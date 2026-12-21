import { spawn } from 'node:child_process'
import { mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'

export class CdpClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl
    this.id = 0
    this.pending = new Map()
    this.listeners = new Map()
  }

  async connect() {
    this.ws = new WebSocket(this.wsUrl)
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true })
      this.ws.addEventListener('error', reject, { once: true })
    })
    this.ws.addEventListener('message', ev => {
      const msg = JSON.parse(ev.data)
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id)
        this.pending.delete(msg.id)
        if (msg.error) reject(new Error(`${msg.error.code}: ${msg.error.message}`))
        else resolve(msg.result)
      } else if (msg.method) {
        const key = msg.sessionId ? `${msg.sessionId}:${msg.method}` : msg.method
        for (const fn of this.listeners.get(key) || []) fn(msg.params, msg)
        for (const fn of this.listeners.get(msg.method) || []) fn(msg.params, msg)
      }
    })
  }

  send(method, params = {}, sessionId = undefined, timeoutMs = 20000) {
    const id = ++this.id
    const payload = { id, method, params }
    if (sessionId) payload.sessionId = sessionId
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id)
          reject(new Error(`CDP timeout (${timeoutMs}ms) on ${method}`))
        }
      }, timeoutMs)
      this.pending.set(id, {
        resolve: v => { clearTimeout(timer); resolve(v) },
        reject: e => { clearTimeout(timer); reject(e) },
      })
      this.ws.send(JSON.stringify(payload))
    })
  }

  on(method, fn, sessionId = undefined) {
    const key = sessionId ? `${sessionId}:${method}` : method
    if (!this.listeners.has(key)) this.listeners.set(key, [])
    this.listeners.get(key).push(fn)
  }

  close() {
    try { this.ws.close() } catch {}
  }
}

export async function launchChrome({ headless = true, extraArgs = [] } = {}) {
  const userDataDir = join(tmpdir(), `dify-cdp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`)
  mkdirSync(userDataDir, { recursive: true })
  const args = [
    ...(headless ? ['--headless=new'] : []),
    '--remote-debugging-port=0',
    `--user-data-dir=${userDataDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-gpu-sandbox',
    '--disable-background-timer-throttling',
    '--disable-backgrounding-occluded-windows',
    '--disable-renderer-backgrounding',
    '--window-size=1280,720',
    ...extraArgs,
    'about:blank',
  ]
  const proc = spawn(CHROME_PATH, args, { stdio: ['ignore', 'pipe', 'pipe'] })
  const wsUrl = await new Promise((resolve, reject) => {
    let stderr = ''
    const timer = setTimeout(() => reject(new Error('Chrome startup timeout: ' + stderr)), 20000)
    proc.stderr.on('data', chunk => {
      const s = chunk.toString()
      stderr += s
      const m = s.match(/DevTools listening on (ws:\/\/[^\s]+)/)
      if (m) {
        clearTimeout(timer)
        resolve(m[1])
      }
    })
    proc.on('exit', code => {
      clearTimeout(timer)
      reject(new Error(`Chrome exited early (${code}): ${stderr}`))
    })
  })
  const client = new CdpClient(wsUrl)
  await client.connect()
  return {
    proc,
    client,
    userDataDir,
    async shutdown() {
      client.close()
      try { proc.kill() } catch {}
      await new Promise(r => setTimeout(r, 300))
      try { rmSync(userDataDir, { recursive: true, force: true }) } catch {}
    },
  }
}

export async function createPage(client, { width = 1280, height = 720, scale = 1 } = {}) {
  const { targetId } = await client.send('Target.createTarget', { url: 'about:blank' })
  const { sessionId } = await client.send('Target.attachToTarget', { targetId, flatten: true })
  await client.send('Page.enable', {}, sessionId)
  await client.send('Runtime.enable', {}, sessionId)
  await client.send('Network.enable', {}, sessionId)
  await client.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: scale,
    mobile: false,
  }, sessionId)

  const logs = []
  const errors = []
  const netFails = []

  client.on('Runtime.consoleAPICalled', p => {
    const txt = (p.args || []).map(a => a.value ?? a.description ?? '').join(' ')
    logs.push({ type: p.type, text: txt })
    if (p.type === 'error') errors.push(`console.error: ${txt}`)
  }, sessionId)
  client.on('Runtime.exceptionThrown', p => {
    const d = p.exceptionDetails
    errors.push(`exception: ${d.text} ${d.exception?.description || ''}`.trim())
  }, sessionId)
  client.on('Network.loadingFailed', p => {
    netFails.push({ requestId: p.requestId, errorText: p.errorText, canceled: p.canceled, type: p.type })
  }, sessionId)
  const reqUrls = new Map()
  const badResponses = []
  client.on('Network.requestWillBeSent', p => {
    reqUrls.set(p.requestId, { url: p.request.url, type: p.type })
  }, sessionId)
  client.on('Network.responseReceived', p => {
    if (p.response.status >= 400) {
      badResponses.push({ url: p.response.url, status: p.response.status, type: p.type })
    }
  }, sessionId)

  return {
    targetId,
    sessionId,
    logs,
    errors,
    netFails,
    reqUrls,
    badResponses,
    async eval(expression) {
      const res = await client.send('Runtime.evaluate', {
        expression,
        awaitPromise: true,
        returnByValue: true,
      }, sessionId)
      if (res.exceptionDetails) {
        throw new Error(`Eval error: ${res.exceptionDetails.text} ${res.exceptionDetails.exception?.description || ''}`)
      }
      return res.result?.value
    },
    async navigate(url, waitMs = 1000) {
      await client.send('Page.navigate', { url }, sessionId)
      await new Promise(r => setTimeout(r, waitMs))
      await this.eval(`document.fonts ? document.fonts.ready : Promise.resolve()`)
    },
    async pressKey(key, code, keyCode) {
      await client.send('Page.bringToFront', {}, sessionId)
      await client.send('Input.dispatchKeyEvent', {
        type: 'keyDown', key, code, windowsVirtualKeyCode: keyCode, nativeVirtualKeyCode: keyCode,
      }, sessionId)
      await client.send('Input.dispatchKeyEvent', {
        type: 'keyUp', key, code, windowsVirtualKeyCode: keyCode, nativeVirtualKeyCode: keyCode,
      }, sessionId)
    },
    async bringToFront() {
      await client.send('Page.bringToFront', {}, sessionId)
    },
    async screenshot(outPath, { format = 'jpeg', quality = 92 } = {}) {
      await client.send('Page.bringToFront', {}, sessionId)
      const params = format === 'png' ? { format: 'png' } : { format: 'jpeg', quality }
      const { data } = await client.send('Page.captureScreenshot', params, sessionId)
      writeFileSync(outPath, Buffer.from(data, 'base64'))
      return Buffer.from(data, 'base64')
    },
  }
}

export function startPlayServer(workDir, extraArgs = ['--no-open']) {
  return new Promise((resolve, reject) => {
    const proc = spawn(process.execPath, ['play.mjs', ...extraArgs], {
      cwd: workDir,
      stdio: ['ignore', 'pipe', 'pipe'],
    })
    let out = ''
    let err = ''
    const timer = setTimeout(() => reject(new Error('play.mjs timeout: ' + out + err)), 15000)
    proc.stdout.on('data', chunk => {
      const s = chunk.toString()
      out += s
      const m = s.match(/http:\/\/127\.0\.0\.1:(\d+)\/1/)
      if (m) {
        clearTimeout(timer)
        resolve({ proc, port: Number(m[1]), baseUrl: `http://127.0.0.1:${m[1]}`, getOut: () => out, getErr: () => err })
      }
    })
    proc.stderr.on('data', chunk => { err += chunk.toString() })
    proc.on('exit', code => {
      clearTimeout(timer)
      reject(new Error(`play.mjs exited (${code}): ${out} ${err}`))
    })
  })
}

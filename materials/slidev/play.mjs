import { createServer } from 'node:http'
import { createReadStream, existsSync } from 'node:fs'
import { stat } from 'node:fs/promises'
import { dirname, extname, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawn } from 'node:child_process'

const root = resolve(dirname(fileURLToPath(import.meta.url)), 'dist')
if (!existsSync(resolve(root, 'index.html'))) {
  console.error('找不到 dist/index.html。请先在讲稿目录运行 npm ci 和 npm run build。')
  process.exit(1)
}
const mime = {
  '.html': 'text/html; charset=utf-8', '.md': 'text/markdown; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json',
}
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost')
    const path = decodeURIComponent(url.pathname)
    const file = resolve(root, '.' + path)
    if (file !== root && !file.startsWith(root + sep)) {
      res.writeHead(403).end()
      return
    }
    const target = extname(file) ? file : resolve(root, 'index.html')
    const info = await stat(target)
    if (!info.isFile()) throw new Error('Missing asset')
    res.writeHead(200, { 'Content-Type': mime[extname(target)] || 'application/octet-stream' })
    createReadStream(target).on('error', () => res.destroy()).pipe(res)
  } catch {
    res.writeHead(404).end()
  }
})

server.on('error', error => {
  if (error.code === 'EADDRINUSE') server.listen(0, '127.0.0.1')
  else { console.error(error.message); process.exitCode = 1 }
})
server.on('listening', () => {
  const url = 'http://127.0.0.1:' + server.address().port
  console.log('投影  ' + url + '/1\n备注  ' + url + '/presenter/1\n按 Ctrl+C 结束播放服务。')
  if (!process.argv.includes('--no-open')) {
    const opener = process.platform === 'win32' ? 'explorer.exe' : process.platform === 'darwin' ? 'open' : 'xdg-open'
    const child = spawn(opener, [url + '/1'], { detached: true, stdio: 'ignore' })
    child.on('error', () => console.log('请在浏览器打开上面的投影地址。'))
    child.unref()
  }
})
server.listen(4173, '127.0.0.1')

import rough from 'roughjs'

// All coordinates are in slide units. Text stays in a separate, crisp SVG layer.
const ink = '#293d51'
const blue = '#1559a8'
const wash = '#bed6f0'

export function sketchDiagram(kind) {
  const pen = rough.generator({ options: { roughness: 1.15, bowing: 1.25, strokeWidth: 1.7, stroke: ink } })
  const paths = []
  const labels = []
  let seed = 31
  const options = (extra = {}) => ({ seed: ++seed, ...extra })
  const draw = shape => paths.push(...pen.toPaths(shape))
  const line = (points, color = blue) => draw(pen.linearPath(points, options({ stroke: color })))
  const text = (x, y, value, size = 20, weight = 600, color = ink, anchor = 'middle') =>
    labels.push({ x, y, value, size, weight, color, anchor })

  function arrow(points, both = false) {
    line(points)
    function tip([px, py], [x, y]) {
      const angle = Math.atan2(y - py, x - px)
      const wing = delta => [x - 9 * Math.cos(angle + delta), y - 9 * Math.sin(angle + delta)]
      line([wing(.49), [x, y], wing(-.49)])
    }
    tip(points.at(-2), points.at(-1))
    if (both) tip(points[1], points[0])
  }

  function frame(x, y, w, h, emph = false) {
    draw(pen.rectangle(x, y, w, h, options({
      stroke: emph ? blue : ink, fill: emph ? wash : '#dfe8f1',
      fillStyle: 'hachure', hachureGap: emph ? 8 : 15, fillWeight: emph ? .85 : .5,
    })))
  }
  function node(x, y, w, h, title, detail = '', emph = false) {
    frame(x, y, w, h, emph)
    text(x + w/2, y + h/2 + (detail ? -4 : 7), title, 21, 650, emph ? blue : ink)
    if (detail) text(x + w/2, y + h/2 + 21, detail, 16, 450)
  }
  function sequence(items) {
    const gap = 32
    const width = (868 - gap * (items.length - 1)) / items.length
    items.forEach(([title, subtitle], i) => {
      const x = 16 + i * (width + gap)
      node(x, 23, width, 78, title, subtitle, i === 1)
      if (i < items.length - 1) arrow([[x + width + 5, 62], [x + width + gap - 5, 62]])
    })
  }

  let height = 123
  let description
  switch (kind) {
    case 'roles':
      description = '开发者在 Dify 工作室配置应用，使用者通过网页或 API 使用应用。'
      sequence([['开发者','约定输入与输出'],['Dify 工作室','配置模型、提示词与流程'],['使用者','通过网页或 API 提交任务']])
      break
    case 'minimal':
      description = '用户提交会议记录，LLM 提取事项、负责人和期限，输出节点返回待办清单。'
      sequence([['用户输入','粘贴会议记录'],['LLM 节点','提取事项、负责人和期限'],['输出节点','返回待办清单']])
      break
    case 'release':
      description = '先预览，再发布，使用者试用后，开发者可进入日志查看运行。'
      sequence([['预览','试一条输入'],['发布','确定交付版本'],['试用','从用户端提交任务'],['日志','回看会话或运行']])
      break
    case 'platform': {
      height = 268
      description = '输入进入工作流，工作流按需组织模型、知识检索、工具调用，接收返回结果并向使用者交付输出。'
      node(13, 19, 143, 66, '用户输入', '问题或任务')
      node(273, 12, 354, 80, '工作流编排', 'Workflow / Chatflow：安排步骤与分支', true)
      node(747, 19, 139, 66, '应用输出', '网页或 API')
      arrow([[161,52],[268,52]])
      arrow([[633,52],[741,52]])
      text(214,40,'提交',15,550,blue)
      text(687,40,'返回',15,550,blue)
      const capabilities = [
        [12, '模型', '分类、提取、生成文本', '调用模型', '返回推理结果'],
        [316,'知识库','保存文档与可检索片段','检索资料','返回相关原文'],
        [620,'工具','连接外部服务或系统','调用接口','返回业务结果'],
      ]
      capabilities.forEach(([x, title, detail, request, result], i) => {
        const cx = x + 134
        const topX = [310, 450, 590][i]
        const bendY = 117
        const pts = i === 1 ? [[cx,98],[cx,179]] : [[topX,98],[topX,bendY],[cx,bendY],[cx,179]]
        arrow(pts,true)
        text(cx - 10,156,request,15,550,blue,'end')
        text(cx + 10,156,result,15,450,ink,'start')
        node(x,186,268,68,title,detail)
        const gx = x + 27
        if (i === 0) {
          line([[gx,222],[gx+9,202],[gx+21,218],[gx,222]])
          for (const [dx,dy] of [[0,222],[9,202],[21,218]]) draw(pen.circle(gx+dx,dy,6,options({fill:blue,fillStyle:'solid',stroke:blue})))
        } else if (i === 1) {
          line([[gx,202],[gx+19,202],[gx+19,223],[gx,223],[gx,202]])
          line([[gx+4,198],[gx+23,198],[gx+23,219]])
          line([[gx+4,209],[gx+14,209]])
        } else {
          line([[gx+3,198],[gx+3,206],[gx+16,206],[gx+16,198]])
          line([[gx,207],[gx,213],[gx+5,219],[gx+14,219],[gx+19,213],[gx+19,207],[gx,207]])
          line([[gx+10,219],[gx+10,227],[gx+18,227]])
        }
      })
      break
    }
    case 'rag':
      height = 214
      description = '团队文档经过清洗与切分后索引入库。提问时检索原文，模型结合原问题和片段生成可溯源回复。'
      node(17,17,157,56,'团队文档')
      node(232,17,171,56,'清洗与切分')
      node(470,17,168,56,'入库与索引')
      arrow([[180,45],[226,45]]); arrow([[409,45],[464,45]])
      arrow([[554,79],[554,100],[317,100],[317,133]])
      text(578,106,'提供可检索的片段',16,450,ink,'start')
      node(17,139,157,58,'用户提问')
      node(232,139,171,58,'检索相关原文','',true)
      node(470,139,168,58,'模型组织回答')
      node(699,139,184,58,'回复并附来源')
      arrow([[180,168],[226,168]]); arrow([[409,168],[464,168]]); arrow([[644,168],[693,168]])
      break
    case 'branches':
      height = 221
      description = '判断意图后分流。使用咨询直接给出问法，越界请求说明范围；查借阅规则时，按检索证据作答或说明缺项。'
      node(10,87,122,45,'判断意图','',true)
      for (const [y,title] of [[17,'查借阅规则'],[87,'问使用方法'],[157,'超出范围']]) {
        node(191,y,134,45,title)
        const mid = y+22
        arrow(mid===109 ? [[137,109],[185,109]] : [[137,109],[157,109],[157,mid],[185,mid]])
      }
      node(367,17,158,45,'改写并检索')
      node(367,87,158,45,'给出示例问法')
      node(367,157,158,45,'说明资料范围')
      for(const y of [39,109,179]) arrow([[331,y],[361,y]])
      node(593,9,293,61,'核对借阅状态','有依据则引用，依据不足则说明',true)
      node(593,92,293,48,'回复缺少依据')
      arrow([[530,39],[587,39]]);arrow([[530,39],[545,39],[545,116],[587,116]])
      text(557,29,'非空',15,500,blue)
      text(567,106,'为空',15,500,blue)
      break
    case 'diagnosis':
      height = 150
      description = '从回答、召回、切分倒查到原文，定位最早出现偏差的环节。'
      sequence([['回答','上下文与回答约束'],['召回','改写、模式与阈值'],['切分','表头继承与切分边界'],['原文','资料是否收录条款']])
      text(450,135,'沿同一次运行往回看：正确片段是否进了模型？原表条件是否留在片段里？',18,450)
      break
    case 'case':
      height = 145
      description = '迁移练习：查询会议室制度、实时空闲状态和办理预约。'
      frame(21,13,855,117)
      text(48,44,'迁移练习  /  校园服务',16,550,blue,'start')
      text(48,81,'明天下午能预约哪间会议室？',28,650,ink,'start')
      text(48,111,'预约规定可以从制度中检索；实时占用与实际预订需要日历系统。',19,450,ink,'start')
      break
    case 'delivery':
      height = 150
      description = '交付可演示的应用与一页设计，包含正例和反例。'
      node(16,16,423,111,'现场演示','指出检索节点，从用户端打开依据。',true)
      node(465,16,419,111,'带走一页设计','写清用户、资料范围以及一正一反两道题。')
      break
    default: throw new Error('Unknown teaching diagram: ' + kind)
  }
  return { paths, labels, height, description }
}

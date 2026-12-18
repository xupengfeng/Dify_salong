// Source: ../../slidev/public/library/guide-original.md, table 1.
// Keep row identity separate from candidate position and from the rank on P18.
export const question = '普通图书尚未到期，已被预约，还能续借吗？'
export const rules = {
  甲: { row: 2, subject: '普通图书', state: '未到期且无人预约', brief: '无人预约', action: '在“我的借阅”中选择“申请续借”。' },
  乙: { row: 3, subject: '普通图书', state: '已被其他读者预约，尚未到期', brief: '已被预约', action: '无法续借，请按原到期日归还。' },
  丙: { row: 1, subject: '普通图书', state: '已逾期', brief: '已逾期', action: '请到借阅服务台处理。' },
}

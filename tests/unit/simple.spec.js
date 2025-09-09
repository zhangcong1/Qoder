// 简单的测试来验证Jest是否正常工作
describe('Simple Test', () => {
  test('Jest is working', () => {
    expect(1 + 1).toBe(2)
  })

  test('Math operations', () => {
    expect(Math.max(1, 2, 3)).toBe(3)
    expect(Math.min(1, 2, 3)).toBe(1)
  })
})
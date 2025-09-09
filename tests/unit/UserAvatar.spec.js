import { shallowMount, createLocalVue } from '@vue/test-utils'
import UserAvatar from '@/components/UserAvatar.vue'

const localVue = createLocalVue()

describe('UserAvatar.vue', () => {
  const mockUser = {
    id: 1,
    username: 'testuser',
    nickname: '测试用户',
    avatar: 'https://example.com/avatar.jpg'
  }

  it('正确渲染用户头像', () => {
    const wrapper = shallowMount(UserAvatar, {
      localVue,
      propsData: {
        user: mockUser,
        size: 40
      }
    })

    expect(wrapper.find('.user-avatar').exists()).toBe(true)
    expect(wrapper.find('.avatar-image').attributes('src')).toBe(mockUser.avatar)
    expect(wrapper.find('.avatar-image').attributes('alt')).toBe(mockUser.nickname)
  })

  it('当没有头像时显示用户名首字母', () => {
    const userWithoutAvatar = {
      ...mockUser,
      avatar: null
    }

    const wrapper = shallowMount(UserAvatar, {
      localVue,
      propsData: {
        user: userWithoutAvatar,
        size: 40
      }
    })

    expect(wrapper.find('.avatar-placeholder').exists()).toBe(true)
    expect(wrapper.find('.avatar-placeholder').text()).toContain('测试')
  })

  it('应用正确的尺寸样式', () => {
    const wrapper = shallowMount(UserAvatar, {
      localVue,
      propsData: {
        user: mockUser,
        size: 60
      }
    })

    const avatarElement = wrapper.find('.user-avatar')
    expect(avatarElement.element.style.width).toBe('60px')
    expect(avatarElement.element.style.height).toBe('60px')
  })

  it('点击头像时触发点击事件', async () => {
    const wrapper = shallowMount(UserAvatar, {
      localVue,
      propsData: {
        user: mockUser,
        clickable: true
      }
    })

    await wrapper.find('.user-avatar').trigger('click')
    expect(wrapper.emitted().click).toBeTruthy()
    expect(wrapper.emitted().click[0]).toEqual([mockUser])
  })

  it('在不同形状下应用正确的CSS类', () => {
    const circleWrapper = shallowMount(UserAvatar, {
      localVue,
      propsData: {
        user: mockUser,
        shape: 'circle'
      }
    })

    const squareWrapper = shallowMount(UserAvatar, {
      localVue,
      propsData: {
        user: mockUser,
        shape: 'square'
      }
    })

    expect(circleWrapper.find('.user-avatar').classes()).toContain('avatar--circle')
    expect(squareWrapper.find('.user-avatar').classes()).toContain('avatar--square')
  })
})
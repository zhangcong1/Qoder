<template>
  <transition name="fade">
    <div 
      v-show="visible" 
      class="back-to-top"
      @click="scrollToTop"
      :class="{ 'mobile': isMobile }"
    >
      <i class="el-icon-top"></i>
    </div>
  </transition>
</template>

<script>
import { scrollToTop } from '@/utils'

export default {
  name: 'BackToTop',
  
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    duration: {
      type: Number,
      default: 300
    }
  },
  
  computed: {
    isMobile() {
      return this.$store.getters['ui/isMobile']
    }
  },
  
  methods: {
    scrollToTop() {
      scrollToTop(this.duration)
    }
  }
}
</script>

<style lang="scss" scoped>
.back-to-top {
  position: fixed;
  right: 30px;
  bottom: 30px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--primary-color);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
  z-index: 1000;
  
  &:hover {
    background: var(--primary-hover);
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
  }
  
  &.mobile {
    right: 20px;
    bottom: 20px;
    width: 40px;
    height: 40px;
  }
  
  i {
    font-size: 18px;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>
import { ref } from 'vue'
import type { Ref } from 'vue'

export interface UseMobileMenuReturn {
  isOpen: Ref<boolean>
  toggle: () => void
  close: () => void
}

export function useMobileMenu(): UseMobileMenuReturn {
  const isOpen = ref(false)

  function toggle(): void {
    isOpen.value = !isOpen.value
  }

  function close(): void {
    isOpen.value = false
  }

  return { isOpen, toggle, close }
}

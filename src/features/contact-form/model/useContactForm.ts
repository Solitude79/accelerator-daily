import { onUnmounted, reactive, ref } from 'vue'
import type { Ref } from 'vue'
import type { ContactFormFields } from './types'

const SUCCESS_MESSAGE_TIMEOUT = 4000

export interface UseContactFormReturn {
  fields: ContactFormFields
  sent: Ref<boolean>
  submit: () => void
}

/**
 * Демо-логика формы обратной связи: без бэкенда,
 * очищает поля и показывает сообщение об успехе.
 */
export function useContactForm(): UseContactFormReturn {
  const fields = reactive<ContactFormFields>({ name: '', email: '', message: '' })
  const sent = ref(false)
  let timer: ReturnType<typeof setTimeout> | undefined

  function submit(): void {
    sent.value = true
    fields.name = ''
    fields.email = ''
    fields.message = ''

    clearTimeout(timer)
    timer = setTimeout(() => {
      sent.value = false
    }, SUCCESS_MESSAGE_TIMEOUT)
  }

  onUnmounted(() => clearTimeout(timer))

  return { fields, sent, submit }
}

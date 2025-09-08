import { useToast } from 'vue-toastification'

export function useValidation() {
  const toast = useToast()

  const notifySuccess = (msg) => toast.success(msg)
  const notifyError = (msg) => toast.error(msg)
  const notifyInfo = (msg) => toast.info(msg)

  return { notifySuccess, notifyError, notifyInfo }
}

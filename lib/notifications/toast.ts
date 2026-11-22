import { toast } from "sonner";

interface Message {
    loading: string,
    success: string,
    error: string,
}

export const toastPromise = <T> (promise: Promise<T>, message: Message) => {
  return toast.promise(promise, {
    loading: message.loading,
    success: message.success,
    error: message.error,
  });
};

export function toastError() {
  return toast.error("No se pudo conectar al servidor")
}
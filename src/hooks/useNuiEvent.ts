import { useEffect } from 'react';

interface NuiMessageData<T = unknown> {
  type: string;
  data: T;
}

export function useNuiEvent<T = any>(
  action: string,
  handler: (data: T) => void
) {
  useEffect(() => {
    const eventListener = (event: MessageEvent<NuiMessageData<T>>) => {
      const { type, data } = event.data;
      if (type === action) {
        handler(data);
      }
    };

    window.addEventListener('message', eventListener);
    return () => window.removeEventListener('message', eventListener);
  }, [action, handler]);
}
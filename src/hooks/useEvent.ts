import { useEffect, useEffectEvent } from 'react';

declare global {
  interface WindowEventMap {
    resetFields: CustomEvent<{ force: boolean }>;
  }
}

export function useEvent(
  eventName: 'resetFields',
  callback: (detail: WindowEventMap['resetFields']['detail']) => void,
) {
  const onReset = useEffectEvent(callback);
  useEffect(() => {
    function listener(event: WindowEventMap['resetFields']) {
      onReset(event.detail);
    }

    window.addEventListener(eventName, listener);
    return () => window.removeEventListener(eventName, listener);
  }, [eventName]);
}

import { useEffect, useEffectEvent, type RefObject } from 'react';

export function useOnClickOutside(
  ref: RefObject<HTMLElement | null>,
  callback: VoidFunction,
) {
  const onOutside = useEffectEvent(callback);

  useEffect(() => {
    function listener({ target }: PointerEvent) {
      if (
        ref.current &&
        target instanceof Node &&
        !ref.current.contains(target)
      ) {
        onOutside();
      }
    }

    document.addEventListener('pointerdown', listener);
    return () => document.removeEventListener('pointerdown', listener);
  }, [ref]);
}

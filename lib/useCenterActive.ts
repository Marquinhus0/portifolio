import { useEffect, useRef } from "react";

/** Mantém o item com aria-current centralizado numa barra que rola na horizontal (celular). */
export function useCenterActive<T extends HTMLElement>(active: string | number) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const bar = ref.current;
    const item = bar?.querySelector<HTMLElement>("[aria-current]");
    if (!bar || !item || bar.scrollWidth <= bar.clientWidth) return;
    const b = bar.getBoundingClientRect();
    const i = item.getBoundingClientRect();
    // Rola só a barra: scrollIntoView interromperia a rolagem da página.
    bar.scrollLeft += i.left + i.width / 2 - (b.left + b.width / 2);
  }, [active]);
  return ref;
}

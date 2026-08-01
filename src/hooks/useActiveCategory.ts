import { useEffect, useState } from 'react';

/**
 * Tracks which category section is currently in view using IntersectionObserver,
 * so the sticky chip nav can highlight the active category.
 */
export function useActiveCategory(ids: string[]): string {
  const [active, setActive] = useState(ids[0] ?? '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry nearest the top that is intersecting.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      {
        // Trigger when a section reaches the upper third of the viewport.
        rootMargin: '-45% 0px -50% 0px',
        threshold: 0,
      },
    );

    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((n): n is HTMLElement => n !== null);
    nodes.forEach((n) => observer.observe(n));

    return () => observer.disconnect();
  }, [ids]);

  return active;
}

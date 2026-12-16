'use client';

import { useEffect, useState } from 'react';

const MAX = 32;

/** The address the visitor asked for. The 404 page is prerendered once for every unknown URL,
 *  so the path is only known in the browser. */
export function RequestedPath({ className }: { className?: string }) {
  const [path, setPath] = useState('This address');
  useEffect(() => {
    let p = window.location.pathname;
    try {
      p = decodeURIComponent(p);
    } catch {
      // malformed escape: show it as typed
    }
    setPath(p.length > MAX ? p.slice(0, MAX - 1) + '…' : p);
  }, []);
  return <span className={className}>{path}</span>;
}

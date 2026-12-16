'use client';

import { useEffect, useState } from 'react';
import { Icon } from '../../icons/Icon';
import { Button } from '../button/Button';

// Some browsers block the async clipboard (embedded views, pages without https); the old way still works there.
function legacyCopy(text: string) {
  const area = document.createElement('textarea');
  area.value = text;
  area.style.cssText = 'position:fixed;opacity:0';
  document.body.append(area);
  area.select();
  const ok = document.execCommand('copy');
  area.remove();
  return ok;
}

export function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    if (status === 'idle') return;
    const id = setTimeout(() => setStatus('idle'), 1600);
    return () => clearTimeout(id);
  }, [status]);

  return (
    <Button
      size="sm"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setStatus('copied');
        } catch {
          setStatus(legacyCopy(text) ? 'copied' : 'failed');
        }
      }}
    >
      <Icon name={status === 'copied' ? 'check' : 'copy'} size={14} />
      <span aria-live="polite">
        {status === 'copied' ? 'Copied' : status === 'failed' ? 'Copy blocked' : label}
      </span>
    </Button>
  );
}

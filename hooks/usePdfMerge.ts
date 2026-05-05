'use client';

import { useState, useCallback } from 'react';
import { mergePdfs } from '@/lib/pdf-merge';
import type { PdfFile } from '@/types';

export function usePdfMerge() {
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<Uint8Array | null>(null);

  const merge = useCallback(
    async (files: PdfFile[], onDone: () => void) => {
      setProgress(0);
      setResult(null);

      const bytes = await mergePdfs(files, (pct) => {
        setProgress(pct);
      });

      setResult(bytes);
      setTimeout(onDone, 450);
    },
    []
  );

  const reset = useCallback(() => {
    setProgress(0);
    setResult(null);
  }, []);

  return { merge, progress, result, reset };
}

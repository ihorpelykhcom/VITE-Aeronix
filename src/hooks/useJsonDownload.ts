import { useEffect, useRef, useState } from 'react';

/**
 * Builds a downloadable JSON blob for form payloads. Revokes the previous
 * object URL whenever a new one is created and on unmount.
 */
export function useJsonDownload() {
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const prevUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (prevUrlRef.current) {
        URL.revokeObjectURL(prevUrlRef.current);
      }
    };
  }, []);

  const createDownload = (payload: Record<string, unknown>) => {
    if (prevUrlRef.current) {
      URL.revokeObjectURL(prevUrlRef.current);
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    prevUrlRef.current = url;
    setDownloadUrl(url);
  };

  return { downloadUrl, createDownload };
}

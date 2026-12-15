import { useEffect, useState } from 'react';

/** Temporary URL to preview a local file; released when the file changes. */
export function useObjectUrl(file: File | null | undefined) {
  const [url, setUrl] = useState<string>();

  useEffect(() => {
    if (!file) {
      setUrl(undefined);
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  return url;
}

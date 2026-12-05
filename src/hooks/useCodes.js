import { useEffect, useState } from 'react';

export function useCodes() {
  const [codes, setCodes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadCodes() {
      setLoading(true);

      try {
        const response = await fetch(`${import.meta.env.BASE_URL}data/codes.json`);
        if (!response.ok) {
          throw new Error(`Codes fetch failed: ${response.status}`);
        }

        const data = await response.json();
        const list = data.codes || [];

        if (active) {
          setCodes(list);
        }
      } catch {
        // Keep default empty codes list on fetch failure.
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadCodes();

    return () => {
      active = false;
    };
  }, []);

  return {
    codes,
    loading
  };
}

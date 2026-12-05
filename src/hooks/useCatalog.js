import { useEffect, useState } from 'react';

const baseUrl = import.meta.env.BASE_URL;

export function useCatalog() {
  const [catalog, setCatalog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadCatalog() {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(`${baseUrl}data/catalog.json`);
        if (!response.ok) {
          throw new Error(`Catalog fetch failed: ${response.status}`);
        }

        const data = await response.json();

        if (active) {
          setCatalog({
            ...data,
            categories: data.categories.map((category) => ({
              ...category,
              image: `${baseUrl}${category.image.replace(/^\//, '')}`
            }))
          });
        }
      } catch (fetchError) {
        if (active) {
          setError(fetchError.message || 'Unknown catalog error');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadCatalog();

    return () => {
      active = false;
    };
  }, []);

  return {
    catalog,
    loading,
    error
  };
}

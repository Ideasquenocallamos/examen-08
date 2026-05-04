import { useState, useCallback } from 'react';

/**
 * Generic hook to track async operation state.
 * Returns { run, loading, error, reset }.
 */
export function useAsync() {
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const run = useCallback(async (asyncFn) => {
    setLoading(true);
    setError(null);
    try {
      const result = await asyncFn();
      return result;
    } catch (err) {
      setError(err.message || 'Ocurrió un error inesperado');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => setError(null), []);

  return { run, loading, error, reset };
}

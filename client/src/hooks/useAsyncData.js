import { useEffect, useState } from 'react';

/**
 * Runs an async loader function and tracks its result.
 *
 * Pass a loader wrapped in useCallback so it only re-runs when its inputs change:
 *   const loadProducts = useCallback(() => getProducts({ category }), [category]);
 *   const { data, isLoading, error } = useAsyncData(loadProducts);
 */
export function useAsyncData(loader) {
  const [state, setState] = useState({ data: null, error: null, loadedFor: null });

  useEffect(() => {
    let isCurrent = true;

    loader()
      .then((data) => isCurrent && setState({ data, error: null, loadedFor: loader }))
      .catch((error) => isCurrent && setState({ data: null, error, loadedFor: loader }));

    // Ignore a response that arrives after the inputs have changed or the component unmounted.
    return () => {
      isCurrent = false;
    };
  }, [loader]);

  const isLoading = state.loadedFor !== loader;
  return { data: isLoading ? null : state.data, error: isLoading ? null : state.error, isLoading };
}

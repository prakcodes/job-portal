import { useEffect, useState } from 'react';

/**
 * Returns a debounced copy of a changing value.
 * @param {*} value
 * @param {number} delay
 * @returns {*}
 */
export default function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedValue(value), delay);
    return () => window.clearTimeout(timer);
  }, [delay, value]);

  return debouncedValue;
}

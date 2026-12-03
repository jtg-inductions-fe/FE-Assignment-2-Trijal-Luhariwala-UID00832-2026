import { useEffect, useState } from 'react';
/**
 * @param value - The debounce value
 * @param delay - Delay in ms after each event
 * @returns Debounced value that updates after delay.
 */
export const useDebouncedValue = <T>(value: T, delay: number): T => {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => clearTimeout(timer);
    }, [value, delay]);

    return debouncedValue;
};

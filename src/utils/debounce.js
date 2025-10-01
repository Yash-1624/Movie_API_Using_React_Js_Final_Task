import { useRef } from 'react';


export default function useDebounce() {
    const timers = useRef({});
    const debounce = (key, fn, delay = 500) => {
        if (timers.current[key]) clearTimeout(timers.current[key]);
        timers.current[key] = setTimeout(() => {
            fn();
        }, delay);
    };
    return debounce;
}
import { useEffect, useRef, useState } from 'react';

const useInView = (options = {}) => {
    const [isInView, setIsInView] = useState(false);
    const ref = useRef(null);

    const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
            setIsInView(true);
        } else {
            setIsInView(false);
        }
    }, options);

    useEffect(() => {
        if (ref.current) {
            observer.observe(ref.current);
        }
        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, [ref, observer]);

    return { ref, isInView };
};

export default useInView;
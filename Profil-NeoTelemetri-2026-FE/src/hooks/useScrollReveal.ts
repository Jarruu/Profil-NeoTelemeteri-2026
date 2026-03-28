import { useEffect, useRef } from 'react';

/**
 * Hook `useScrollReveal` — Intersection Observer-based scroll animation.
 *
 * Menambahkan class `visible` ke elemen target ketika ia memasuki viewport,
 * sehingga animasi CSS (defined di global atau per-komponen CSS) bisa terpicu.
 *
 * @param threshold Persentase elemen yang harus terlihat sebelum animasi muncul (default 0.15)
 * @param once Apakah animasi hanya terjadi sekali (default true)
 */
const useScrollReveal = (threshold = 0.15, once = true) => {
    const ref = useRef<HTMLElement | null>(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        if (once) {
                            observer.unobserve(entry.target);
                        }
                    } else if (!once) {
                        entry.target.classList.remove('visible');
                    }
                });
            },
            { threshold }
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, [threshold, once]);

    return ref;
};

export default useScrollReveal;

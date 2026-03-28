import { useRef, useEffect } from 'react';
import './FamilySection.css';

// Urutan data foto generasi mulai dari Founder hingga angkatan 2026
const familyGenerations = [
    { id: 'gen-00', title: 'FOUNDER', subtitle: 'UKM NEO TELEMETRI', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800' },
    { id: 'gen-10', title: 'PENGURUS 2010 - 2011', subtitle: 'UKM NEO TELEMETRI', image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=800' },
    { id: 'gen-11', title: 'PENGURUS 2011 - 2012', subtitle: 'UKM NEO TELEMETRI', image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&q=80&w=800' },
    { id: 'gen-12', title: 'PENGURUS 2012 - 2013', subtitle: 'UKM NEO TELEMETRI', image: 'https://images.unsplash.com/photo-1540317580385-a7b4582e3ca9?auto=format&fit=crop&q=80&w=800' },
    { id: 'gen-13', title: 'PENGURUS 2013 - 2014', subtitle: 'UKM NEO TELEMETRI', image: 'https://images.unsplash.com/photo-1475721025505-11ebfbea84fc?auto=format&fit=crop&q=80&w=800' },
    { id: 'gen-14', title: 'PENGURUS 2014 - 2015', subtitle: 'UKM NEO TELEMETRI', image: 'https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&q=80&w=800' },
    { id: 'gen-15', title: 'PENGURUS 2015 - 2016', subtitle: 'UKM NEO TELEMETRI', image: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&q=80&w=800' },
    { id: 'gen-16', title: 'PENGURUS 2016 - 2017', subtitle: 'UKM NEO TELEMETRI', image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=800' },
    { id: 'gen-17', title: 'PENGURUS 2017 - 2018', subtitle: 'UKM NEO TELEMETRI', image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=800' },
    { id: 'gen-18', title: 'PENGURUS 2018 - 2019', subtitle: 'UKM NEO TELEMETRI', image: 'https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&q=80&w=800' },
    { id: 'gen-19', title: 'PENGURUS 2019 - 2020', subtitle: 'UKM NEO TELEMETRI', image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800' },
    { id: 'gen-20', title: 'PENGURUS 2020 - 2021', subtitle: 'UKM NEO TELEMETRI', image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800' },
    { id: 'gen-21', title: 'PENGURUS 2021 - 2022', subtitle: 'UKM NEO TELEMETRI', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800' },
    { id: 'gen-22', title: 'PENGURUS 2022 - 2023', subtitle: 'UKM NEO TELEMETRI', image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800' },
    { id: 'gen-23', title: 'PENGURUS 2023 - 2024', subtitle: 'UKM NEO TELEMETRI', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800' },
    { id: 'gen-24', title: 'PENGURUS 2024 - 2025', subtitle: 'UKM NEO TELEMETRI', image: 'https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&q=80&w=800' },
    { id: 'gen-25', title: 'PENGURUS 2025 - 2026', subtitle: 'UKM NEO TELEMETRI', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800' },
];

// Hook reveal: tambah class 'visible' saat elemen masuk viewport
function useReveal(delay = 0) {
    const ref = useRef<HTMLElement>(null);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTimeout(() => el.classList.add('visible'), delay);
                    observer.unobserve(el);
                }
            },
            { threshold: 0.15 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [delay]);
    return ref;
}

const FamilySection = () => {
    const leftRef  = useReveal(0);
    const rightRef = useReveal(250);

    // Array digandakan agar rotasinya (infinite loop) mulus tanpa jeda kosong
    const duplicatedFamily = [...familyGenerations, ...familyGenerations];

    return (
        <section className="family" id="family">
            <div className="container family__container">
                {/* Teks kiri — animasi pop-up dari tengah */}
                <div
                    className="family__left reveal-scale"
                    ref={leftRef as React.RefObject<HTMLDivElement>}
                >
                    <p className="family__tag">THE LEGACY</p>
                    <h2 className="family__title">Our Family</h2>
                    <p className="family__subtitle">
                        The heart of Neo Telemetri, a lasting bond that connects generations through shared growth and purpose.
                    </p>
                </div>

                {/* Kolom kanan — fade-up setelah teks kiri */}
                <div
                    className="family__right reveal"
                    ref={rightRef as React.RefObject<HTMLDivElement>}
                >
                    <div className="family__marquee-wrapper">
                        <div className="family__marquee-track">
                            {duplicatedFamily.map((gen, idx) => (
                                <div key={`${gen.id}-${idx}`} className="family__card">
                                    <img src={gen.image} alt={gen.title} className="family__card-img" />
                                    <div className="family__card-overlay">
                                        <div className="family__card-content">
                                            <h3 className="family__card-title">{gen.title}</h3>
                                            <p className="family__card-subtitle">{gen.subtitle}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FamilySection;

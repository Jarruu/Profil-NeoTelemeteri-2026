import { useRef, useEffect } from 'react';
import './FamilySection.css';

// ── Import foto pengurus dari assets/fotoPengurus ──
import imgFounder   from '../../assets/fotoPengurus/0FOUNDER .png';
import img2010      from '../../assets/fotoPengurus/2010-2011.PNG';
import img2012      from '../../assets/fotoPengurus/2012-2013.PNG';
import img2013      from '../../assets/fotoPengurus/2013-2014.PNG';
import img2014      from '../../assets/fotoPengurus/2014-2015.PNG';
import img2015      from '../../assets/fotoPengurus/2015-2016.PNG';
import img2016      from '../../assets/fotoPengurus/2016.jpeg';
import img2017      from '../../assets/fotoPengurus/2017.jpeg';
import img2018      from '../../assets/fotoPengurus/2018.jpeg';
import img2019      from '../../assets/fotoPengurus/2019-2020.jpeg';
import img2021      from '../../assets/fotoPengurus/2021-2022.jpeg';
import img2022      from '../../assets/fotoPengurus/2022-2023.jpg';
import img2024      from '../../assets/fotoPengurus/2024-2025.jpeg';
import img2026      from '../../assets/fotoPengurus/2026.JPEG';

// Urutan data foto generasi mulai dari Founder hingga angkatan 2026 (diurutkan berdasarkan tahun)
const familyGenerations = [
    { id: 'gen-00', title: 'FOUNDER',            subtitle: 'UKM NEO TELEMETRI', image: imgFounder },
    { id: 'gen-10', title: 'PENGURUS 2010 - 2011', subtitle: 'UKM NEO TELEMETRI', image: img2010 },
    { id: 'gen-12', title: 'PENGURUS 2012 - 2013', subtitle: 'UKM NEO TELEMETRI', image: img2012 },
    { id: 'gen-13', title: 'PENGURUS 2013 - 2014', subtitle: 'UKM NEO TELEMETRI', image: img2013 },
    { id: 'gen-14', title: 'PENGURUS 2014 - 2015', subtitle: 'UKM NEO TELEMETRI', image: img2014 },
    { id: 'gen-15', title: 'PENGURUS 2015 - 2016', subtitle: 'UKM NEO TELEMETRI', image: img2015 },
    { id: 'gen-16', title: 'PENGURUS 2016 - 2017', subtitle: 'UKM NEO TELEMETRI', image: img2016 },
    { id: 'gen-17', title: 'PENGURUS 2017 - 2018', subtitle: 'UKM NEO TELEMETRI', image: img2017 },
    { id: 'gen-18', title: 'PENGURUS 2018 - 2019', subtitle: 'UKM NEO TELEMETRI', image: img2018 },
    { id: 'gen-19', title: 'PENGURUS 2019 - 2020', subtitle: 'UKM NEO TELEMETRI', image: img2019 },
    { id: 'gen-21', title: 'PENGURUS 2021 - 2022', subtitle: 'UKM NEO TELEMETRI', image: img2021 },
    { id: 'gen-22', title: 'PENGURUS 2022 - 2023', subtitle: 'UKM NEO TELEMETRI', image: img2022 },
    { id: 'gen-24', title: 'PENGURUS 2024 - 2025', subtitle: 'UKM NEO TELEMETRI', image: img2024 },
    { id: 'gen-25', title: 'PENGURUS 2025 - 2026', subtitle: 'UKM NEO TELEMETRI', image: img2026 },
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

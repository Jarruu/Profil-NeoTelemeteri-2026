import { useRef, useEffect } from 'react';
import './BulletinSection.css';

const bulletinItems = [
    {
        id: 1,
        title: 'Open Recruitment Neo Telemetri',
        excerpt: 'Lorem ipsum dolor sit amet consectetur. Suspendisse nisl purus sagittis mollis aliquet leo elementum. Dolor nulla sit habitant quam.',
        // Detail yang tampil saat kartu dibalik
        detail: 'Neo Telemetri membuka kesempatan bagi para mahasiswa Universitas Andalas yang ingin bergabung dan berkembang bersama kami. Kompetensi yang dibutuhkan: Teknologi Informasi, Multimedia, Jaringan. Daftar sekarang melalui link di bio Instagram kami.',
        date: '15 Maret 2026',
        category: 'Rekrutmen',
        image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 2,
        title: 'Workshop Teknologi AI & IoT 2026',
        excerpt: 'Lorem ipsum dolor sit amet consectetur. Suspendisse nisl purus sagittis mollis aliquet leo elementum. Dolor nulla sit habitant quam.',
        detail: 'Neo Telemetri mengadakan workshop intensif bertema Artificial Intelligence dan Internet of Things. Peserta akan mendapatkan hands-on experience dengan hardware terkini dan framework AI populer. Kuota terbatas — daftarkan dirimu segera!',
        date: '20 Maret 2026',
        category: 'Workshop',
        image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 3,
        title: 'Peluncuran Program Magang Internal',
        excerpt: 'Lorem ipsum dolor sit amet consectetur. Suspendisse nisl purus sagittis mollis aliquet leo elementum. Dolor nulla sit habitant quam.',
        detail: 'Program magang internal Neo Telemetri hadir untuk memberikan pengalaman kerja nyata kepada anggota aktif. Tersedia posisi di divisi Programming, Desain, dan Jaringan. Durasi: 3 bulan dengan sertifikat resmi dan portofolio.',
        date: '1 April 2026',
        category: 'Program',
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800'
    }
];

// Hook reveal untuk animasi scroll masuk viewport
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
            { threshold: 0.1 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [delay]);
    return ref;
}

const BulletinSection = () => {
    const headerRef  = useReveal(0);
    const card1Ref   = useReveal(100);
    const card2Ref   = useReveal(250);
    const card3Ref   = useReveal(400);
    const cardRefs   = [card1Ref, card2Ref, card3Ref];

    return (
        <section className="bulletin" id="bulletin">
            <div className="container">
                {/* Header — animasi pop-up dari tengah */}
                <div
                    className="bulletin__header-main reveal-scale"
                    ref={headerRef as React.RefObject<HTMLDivElement>}
                >
                    <p className="bulletin__tag">UPDATES</p>
                    <h2 className="bulletin__title-main">Our Bulletin</h2>
                    <p className="bulletin__subtitle">
                        Berita terbaru dan perkembangan terkini dari Neo Telemetri dan industri teknologi.
                    </p>
                </div>

                <div className="bulletin__header">
                    <h2 className="bulletin__title-small">LATEST NEWS</h2>
                </div>

                {/* Grid Flip Cards */}
                <div className="bulletin__grid">
                    {bulletinItems.map((item, idx) => (
                        <div
                            key={item.id}
                            className="bulletin__flip-outer reveal"
                            ref={cardRefs[idx] as React.RefObject<HTMLDivElement>}
                        >
                            <div className="bulletin__flip-inner">

                                {/* Sisi Depan */}
                                <div className="bulletin__flip-front">
                                    <div className="bulletin__card-img-wrapper">
                                        <img src={item.image} alt={item.title} className="bulletin__card-img" />
                                    </div>
                                    <div className="bulletin__card-body">
                                        <span className="bulletin__card-category">{item.category}</span>
                                        <h3 className="bulletin__card-title">{item.title}</h3>
                                        <p className="bulletin__card-excerpt">{item.excerpt}</p>
                                        <p className="bulletin__flip-hint">Hover untuk detail →</p>
                                    </div>
                                </div>

                                {/* Sisi Belakang */}
                                <div className="bulletin__flip-back">
                                    <div className="bulletin__back-content">
                                        <span className="bulletin__card-category bulletin__card-category--back">{item.category}</span>
                                        <h3 className="bulletin__back-title">{item.title}</h3>
                                        <p className="bulletin__back-date">📅 {item.date}</p>
                                        <p className="bulletin__back-detail">{item.detail}</p>
                                    </div>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BulletinSection;

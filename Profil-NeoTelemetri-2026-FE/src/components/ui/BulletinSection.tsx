import { useRef, useEffect, useState } from 'react';
import { getPublicNews } from '../../services/apiService';
import './BulletinSection.css';

interface NewsItem {
    id: string;
    title: string;
    slug: string;
    shortDescription: string;
    content: string;
    coverImage: string | null;
    createdAt: string;
}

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

const BulletinCard = ({ item, index }: { item: NewsItem; index: number }) => {
    const ref = useReveal(100 + (index % 3) * 150);
    const imageUrl = item.coverImage 
        ? (item.coverImage.startsWith('http') ? item.coverImage : `http://localhost:3000${item.coverImage}`)
        : 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800';
    
    const formattedDate = new Date(item.createdAt).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    return (
        <div
            className="bulletin__flip-outer reveal"
            ref={ref as React.RefObject<HTMLDivElement>}
        >
            <div className="bulletin__flip-inner">
                {/* Sisi Depan */}
                <div className="bulletin__flip-front">
                    <div className="bulletin__card-img-wrapper">
                        <img src={imageUrl} alt={item.title} className="bulletin__card-img" />
                    </div>
                    <div className="bulletin__card-body">
                        <span className="bulletin__card-category">Update</span>
                        <h3 className="bulletin__card-title">{item.title}</h3>
                        <p className="bulletin__card-excerpt">{item.shortDescription}</p>
                        <p className="bulletin__flip-hint">Hover untuk detail →</p>
                    </div>
                </div>

                {/* Sisi Belakang */}
                <div className="bulletin__flip-back">
                    <div className="bulletin__back-content">
                        <span className="bulletin__card-category bulletin__card-category--back">Update</span>
                        <h3 className="bulletin__back-title">{item.title}</h3>
                        <p className="bulletin__back-date">📅 {formattedDate}</p>
                        <p className="bulletin__back-detail">{item.content}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const BulletinSection = () => {
    const headerRef = useReveal(0);
    const [news, setNews] = useState<NewsItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const data = await getPublicNews();
                // We show the first 3 news items on landing page
                setNews(data.slice(0, 3));
            } catch (error) {
                console.error('Error fetching news:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchNews();
    }, []);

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
                    {loading ? (
                        <p>Loading news...</p>
                    ) : (
                        news.map((item, idx) => (
                            <BulletinCard key={item.id} item={item} index={idx} />
                        ))
                    )}
                </div>
            </div>
        </section>
    );
};

export default BulletinSection;

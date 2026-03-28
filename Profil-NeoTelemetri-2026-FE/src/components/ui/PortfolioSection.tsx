import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './PortfolioSection.css';

// TODO: Nanti kalau gambarnya sudah ada, cukup import file gambarnya disini.
// Contoh: import imageBaktiUnand from '../../assets/bakti-unand.png';
// Lalu pada bagian "image: '...'", ganti dengan "image: imageBaktiUnand"

const portfolioItems = [
    { 
        id: 1, 
        title: 'UI Website Bakti Unand', 
        subtitle: 'By UI/ UX Sub-Division', 
        image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800'
    },
    { 
        id: 2, 
        title: 'Website SIPENJARU', 
        subtitle: 'By Web Programming Sub-Division', 
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
    },
    { 
        id: 3, 
        title: 'Aplikasi My Unand', 
        subtitle: 'By Mobile Programming Sub-Division', 
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800'
    },
    { 
        id: 4, 
        title: 'Aplikasi My Unand', 
        subtitle: 'By Mobile Programming Sub-Division', 
        image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=800'
    },
    { 
        id: 5, 
        title: 'UI Website Bakti Unand', 
        subtitle: 'By UI/ UX Sub-Division', 
        image: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?auto=format&fit=crop&q=80&w=800'
    },
    { 
        id: 6, 
        title: 'Website SIPENJARU', 
        subtitle: 'By Web Programming Sub-Division', 
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800'
    },
];

// Hook reveal: menambah class 'visible' ke elemen saat masuk viewport
function useReveal(delay = 0) {
    const ref = useRef<HTMLDivElement>(null);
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

const PortfolioSection = () => {
    const headerRef  = useReveal(0);
    const card1Ref   = useReveal(100);
    const card2Ref   = useReveal(200);
    const card3Ref   = useReveal(300);
    const card4Ref   = useReveal(400);
    const card5Ref   = useReveal(500);
    const card6Ref   = useReveal(600);

    const cardRefs = [card1Ref, card2Ref, card3Ref, card4Ref, card5Ref, card6Ref];

    return (
        <section className="portfolio" id="portfolio">
            <div className="container">
                <div className="portfolio__header reveal" ref={headerRef}>
                    <div className="portfolio__header-left">
                        <p className="portfolio__tag">THE IMPACT</p>
                        <h2 className="portfolio__title">Portofolio</h2>
                        <p className="portfolio__subtitle">
                            A curated showcase of projects, initiatives, and achievements that reflect our growth and technological contribution.
                        </p>
                    </div>
                    <div className="portfolio__header-right">
                        <Link to="/marketing" onClick={() => window.scrollTo(0, 0)} className="portfolio__view-all">
                            View all
                            <div className="portfolio__view-all-icon">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                        </Link>
                    </div>
                </div>

                <div className="portfolio__grid">
                    {portfolioItems.map((item, idx) => (
                        <div
                            key={item.id}
                            className="portfolio__item reveal"
                            ref={cardRefs[idx]}
                        >
                            <div className="portfolio__item-img">
                                <img src={item.image} alt={item.title} className="portfolio__item-image-asset" />
                                <div className="portfolio__item-overlay"></div>
                            </div>
                            <div className="portfolio__item-info">
                                <h4 className="portfolio__item-title">{item.title}</h4>
                                <span className="portfolio__item-subtitle">{item.subtitle}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PortfolioSection;

import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import useScrollReveal from '../../hooks/useScrollReveal';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPublicProjects } from '../../services/apiService';
import decor1 from '../../assets/image 7481.png';
import decor2 from '../../assets/image 7482.png';
import decor3 from '../../assets/image 7483.png';
import './MarketingPage.css';

interface Project {
    id: string;
    name: string;
    description: string;
    division: string;
    category: string;
    coverImage: string | null;
    slug: string;
}

// --- ProductDropdown component placed before MarketingPage to avoid hoisting issues ---
const ProductDropdown = () => {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        function onDocClick(e: MouseEvent) {
            if (!ref.current) return;
            if (!ref.current.contains(e.target as Node)) setOpen(false);
        }
        document.addEventListener('click', onDocClick);
        return () => document.removeEventListener('click', onDocClick);
    }, []);

    const go = (path: string) => {
        setOpen(false);
        navigate(path);
        window.scrollTo({ top: 0 });
    };

    return (
        <div className="marketing-products__dropdown" ref={ref}>
            <button
                className="marketing-products__view-all btn-primary"
                aria-haspopup="menu"
                aria-expanded={open}
                onClick={(e) => { e.stopPropagation(); setOpen(!open); }}
            >
                See more
            </button>

            <ul className={`marketing-products__menu ${open ? 'open' : ''}`} role="menu">
                <li role="menuitem" tabIndex={0} className="marketing-products__menu-item" onClick={() => go('/programming-products')}>Programming</li>
                <li role="menuitem" tabIndex={0} className="marketing-products__menu-item" onClick={() => go('/multimedia-products')}>Multimedia & Design</li>
                <li role="menuitem" tabIndex={0} className="marketing-products__menu-item" onClick={() => go('/skj-products')}>Sistem Komputer & Jaringan</li>
            </ul>
        </div>
    );
};

const ROTATING_WORDS = ['Catalogue', 'Portofolio', 'Showcase'];

const MarketingPage = () => {
    // Hooks untuk animasi scroll section per section
    const heroRef = useScrollReveal();
    const statsRef = useScrollReveal();
    const featHeaderRef = useScrollReveal();
    const featShowcaseRef = useScrollReveal();
    const prodHeaderRef = useScrollReveal();
    const prodGridRef = useScrollReveal();
    const ctaRef = useScrollReveal();
    const clientsHeaderRef = useScrollReveal();
    const clientsArchRef = useScrollReveal();

    const [headerWordIdx, setHeaderWordIdx] = useState(0);
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        const interval = setInterval(() => {
            setHeaderWordIdx((prev) => (prev + 1) % ROTATING_WORDS.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const data = await getPublicProjects();
                setProjects(data);
            } catch (error) {
                console.error('Error fetching projects:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProjects();
    }, []);

    const featuredProjects = projects.slice(0, 3);
    const lineupProjects = projects; // Show all projects in the lineup

    const getImageUrl = (imagePath: string | null) => {
        if (!imagePath) return 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=1200';
        return imagePath.startsWith('http') ? imagePath : `http://localhost:3000${imagePath}`;
    };

    return (
        <div className="marketing-page-wrapper">
            <Navbar />
            
            <main className="marketing-main">
                {/* 1. HERO SECTION (CATALOGUE) */}
                <section 
                    className="marketing-hero reveal-up" 
                    ref={heroRef as React.RefObject<HTMLElement>}
                >
                    <div className="marketing-hero__bg-grid"></div>
                    <div className="container marketing-hero__container">
                        <h1 className="marketing-hero__title">
                            Welcome to <span style={{ whiteSpace: 'nowrap' }}>Neo Telemetri</span> <br/>
                            <span 
                                key={ROTATING_WORDS[headerWordIdx]} 
                                className="marketing-hero__title-highlight animate-word"
                            >
                                {ROTATING_WORDS[headerWordIdx]}
                            </span>
                        </h1>
                        <p className="marketing-hero__subtitle">
                            Immerse yourself in a gallery of excellence where ideas transform into reality. This space showcases our best works and experimental prototypes built with a deep commitment to technological growth. Witness firsthand how we craft intelligent systems to empower the next generation.
                        </p>
                        <button 
                            className="marketing-hero__cta"
                            onClick={() => document.getElementById('products-lineup')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            View Our Projects
                        </button>
                    </div>
                </section>

                {/* 2. STATISTICS SECTION */}
                <section 
                    className="marketing-stats reveal-up"
                    ref={statsRef as React.RefObject<HTMLElement>}
                >
                    <div className="container marketing-stats__container">
                        <div className="stat-item">
                            <h3 className="stat-item__number">{projects.length}+</h3>
                            <p className="stat-item__title">Projects Delivered</p>
                            <p className="stat-item__desc">Transforming complex ideas into functional and high quality digital solutions.</p>
                        </div>
                        <div className="stat-item">
                            <h3 className="stat-item__number">40</h3>
                            <p className="stat-item__title">Tech Visionaries</p>
                            <p className="stat-item__desc">Empowering a collaborative community to lead the future of technology.</p>
                        </div>
                        <div className="stat-item">
                            <h3 className="stat-item__number">99%</h3>
                            <p className="stat-item__title">System Reability</p>
                            <p className="stat-item__desc">Maintaining robust infrastructure to ensure seamless connectivity and peak performance.</p>
                        </div>
                        <div className="stat-item">
                            <h3 className="stat-item__number">10+</h3>
                            <p className="stat-item__title">Expertise of years</p>
                            <p className="stat-item__desc">More than a decade dedicated to research and digital transformation</p>
                        </div>
                    </div>
                </section>

                {/* 3. FEATURED SHOWCASE */}
                <section className="marketing-featured">
                    <div className="container">
                        <div 
                            className="marketing-section-header reveal-up"
                            ref={featHeaderRef as React.RefObject<HTMLDivElement>}
                        >
                            <span className="marketing-section-label">SELECTED WORK</span>
                            <h2 className="marketing-section-title">Featured Showcase</h2>
                            <p className="marketing-section-desc">A curated collection of our most impactful digital solutions and technical experiments.</p>
                        </div>

                        <div 
                            className="marketing-featured__accordion reveal-up"
                            ref={featShowcaseRef as React.RefObject<HTMLDivElement>}
                        >
                            {loading ? (
                                <p style={{ color: 'white' }}>Loading showcase...</p>
                            ) : (
                                featuredProjects.map((project, idx) => (
                                    <div key={project.id} className={`accordion-card ${idx === 0 ? 'active' : ''}`}>
                                        <img src={getImageUrl(project.coverImage)} alt={project.name} />
                                        <div className="accordion-card__content">
                                            <h3>{project.name}</h3>
                                            <p>By {project.division} Division</p>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </section>

                {/* 4. OUR PRODUCTS */}
                <section className="marketing-products" id="products-lineup">
                    <div className="container">
                        <div 
                            className="marketing-products__header reveal-up"
                            ref={prodHeaderRef as React.RefObject<HTMLDivElement>}
                            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}
                        >
                            <div className="marketing-section-header" style={{ marginBottom: 0 }}>
                                <span className="marketing-section-label" style={{ color: '#3A63F5' }}>PRODUCT LINEUP</span>
                                <h2 className="marketing-section-title">Our Products</h2>
                            </div>
                            
                            {/* Dropdown 'See more' */}
                            <ProductDropdown />
                        </div>

                        <div 
                            className="marketing-products__grid reveal-up"
                            ref={prodGridRef as React.RefObject<HTMLDivElement>}
                        >
                            {loading ? (
                                <p style={{ color: 'white' }}>Loading products...</p>
                            ) : (
                                <div className="marketing-products__cards">
                                    {lineupProjects.map((project) => (
                                        <div key={project.id} className="portfolio__item">
                                            <div className="portfolio__item-img">
                                                <img src={getImageUrl(project.coverImage)} alt={project.name} className="portfolio__item-image-asset" />
                                                <div className="portfolio__item-overlay"></div>
                                            </div>
                                            <div className="portfolio__item-info">
                                                <h4 className="portfolio__item-title">{project.name}</h4>
                                                <span className="portfolio__item-subtitle">By {project.division} Division</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* 5. CTA BANNER */}
                <section 
                    className="marketing-cta reveal-up"
                    ref={ctaRef as React.RefObject<HTMLElement>}
                >
                    <div className="container marketing-cta__container">
                        <div className="marketing-cta__decor">
                            <img src={decor1} alt="" className="marketing-cta__decor-img decor-1" />
                            <img src={decor2} alt="" className="marketing-cta__decor-img decor-2" />
                            <img src={decor3} alt="" className="marketing-cta__decor-img decor-3" />
                        </div>
                        <div className="marketing-cta__content">
                            <h2 className="marketing-cta__title">Butuh Solusi Digital?</h2>
                            <p className="marketing-cta__desc">
                                Konsultasikan proyek Anda dan temukan solusi teknologi yang tepat bersama kami.
                            </p>
                            <a 
                                href="https://www.instagram.com/neotelemetri.project" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="marketing-hero__cta"
                                style={{ display: 'inline-block', textDecoration: 'none' }}
                            >
                                Contact Us
                            </a>
                        </div>
                    </div>
                </section>

                {/* 6. OUR HAPPY CLIENTS */}
                <section className="marketing-clients">
                    <div className="container">
                        <div 
                            className="marketing-section-header text-center reveal-up"
                            ref={clientsHeaderRef as React.RefObject<HTMLDivElement>}
                        >
                            <span className="marketing-section-label">RECOGNITION</span>
                            <h2 className="marketing-section-title">Our Happy Clients</h2>
                            <p className="marketing-section-desc mx-auto">Seeing our clients succeed is our greatest reward</p>
                        </div>

                        <div 
                            className="marketing-clients__arch reveal-up"
                            ref={clientsArchRef as React.RefObject<HTMLDivElement>}
                        >
                            {
                                // Stock images (Unsplash) used as placeholders
                                [
                                    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800',
                                    // replaced broken image for client 2
                                    'https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&q=80&w=800',
                                    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=800',
                                    'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?auto=format&fit=crop&q=80&w=800',
                                    // replaced broken image for client 5
                                    'https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&q=80&w=800'
                                ].map((src, idx) => (
                                    <div key={idx} className={`client-potrait potrait-${idx+1}`}>
                                        <img src={src} alt={`Client ${idx+1}`} className="client-potrait__img" />
                                    </div>
                                ))
                            }

                            {/* decorative accent removed as requested */}
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default MarketingPage;
 

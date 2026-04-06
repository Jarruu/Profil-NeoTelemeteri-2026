import { useState, useEffect } from 'react';
import useScrollReveal from '../../hooks/useScrollReveal';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import progLogo from '../../assets/ProgLogo.png';
import decor1 from '../../assets/image 7481.png';
import decor2 from '../../assets/image 7482.png';
import decor3 from '../../assets/image 7483.png';
import ProjectModal from '../../components/ui/ProjectModal';
import type { Project as ModalProject } from '../project-detail/ProjectDetailPage';
import { getPublicProjects } from '../../services/apiService';
import './ProgrammingProductsPage.css';

interface BackendProject {
    id: string;
    name: string;
    slug: string;
    description: string;
    coverImage: string | null;
    division: 'Programming' | 'Multimedia' | 'SKJ';
    category: 'Web' | 'Mobile';
    projectLink: string | null;
    creationDate: string;
}

const techStackIcons = [
    { name: 'React', iconUrl: 'https://cdn.worldvectorlogo.com/logos/react-2.svg' },
    { name: 'Next.js', iconUrl: 'https://cdn.worldvectorlogo.com/logos/next-js.svg' },
    { name: 'NestJS', iconUrl: 'https://cdn.worldvectorlogo.com/logos/nestjs.svg' },
    { name: 'Node.js', iconUrl: 'https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg' },
    { name: 'Express.js', iconUrl: 'https://cdn.worldvectorlogo.com/logos/express-109.svg' },
    { name: 'Laravel', iconUrl: 'https://cdn.worldvectorlogo.com/logos/laravel-2.svg' },
    { name: 'Python', iconUrl: 'https://cdn.worldvectorlogo.com/logos/python-5.svg' },
    { name: 'Kotlin', iconUrl: 'https://cdn.worldvectorlogo.com/logos/kotlin-1.svg' },
    { name: 'MySQL', iconUrl: 'https://cdn.worldvectorlogo.com/logos/mysql-3.svg' },
    { name: 'PostgreSQL', iconUrl: 'https://cdn.worldvectorlogo.com/logos/postgresql.svg' },
    { name: 'MongoDB', iconUrl: 'https://cdn.worldvectorlogo.com/logos/mongodb-icon-1.svg' },
    { name: 'Firebase', iconUrl: 'https://cdn.worldvectorlogo.com/logos/firebase-1.svg' },
    { name: 'Docker', iconUrl: 'https://cdn.worldvectorlogo.com/logos/docker.svg' },
    { name: 'AWS', iconUrl: 'https://cdn.worldvectorlogo.com/logos/aws-2.svg' },
];

const ProgrammingProductsPage = () => {
    const [activeTab, setActiveTab] = useState<'Web' | 'Mobile'>('Web');
    const [currentSlide, setCurrentSlide] = useState(0);
    const [selectedProject, setSelectedProject] = useState<ModalProject | null>(null);
    const [projects, setProjects] = useState<BackendProject[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const heroRef = useScrollReveal();
    const productsRef = useScrollReveal();
    const techstackRef = useScrollReveal();
    const ctaRef = useScrollReveal();

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const res = await getPublicProjects();
                const data = res.data || res;
                if (Array.isArray(data)) {
                    setProjects(data.filter((p: BackendProject) => p.division === 'Programming'));
                }
            } catch (error) {
                console.error('Failed to fetch projects:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchProjects();
    }, []);

    const filteredProducts = projects.filter(p => p.category === activeTab);

    const handlePrev = () => {
        if (currentSlide > 0) setCurrentSlide(currentSlide - 1);
    };

    const handleNext = () => {
        if (currentSlide < filteredProducts.length - 1) setCurrentSlide(currentSlide + 1);
    };

    const getImageUrl = (path: string | null) => {
        if (!path) return 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800';
        if (path.startsWith('http')) return path;
        return `http://localhost:3000${path}`;
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
    };

    const openModal = (p: BackendProject) => {
        const modalProject: ModalProject = {
            id: p.id,
            title: p.name,
            date: formatDate(p.creationDate),
            category: p.category,
            coverImage: getImageUrl(p.coverImage),
            websiteUrl: p.projectLink || undefined,
            about: p.description,
            solution: '', // Not available in public list API
            techStack: [] // Removed from modal anyway
        };
        setSelectedProject(modalProject);
    };

    return (
        <div className="prog-products-wrapper">
            <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
            <Navbar />
            
            <main className="prog-products-main">
                {/* Hero Section */}
                <section className="prog-products-hero">
                    <div className="prog-products-hero__bg-grid" />
                    
                    <div className="container prog-products-hero__container">
                        <div className="prog-products-hero__content reveal" ref={heroRef as React.RefObject<HTMLDivElement>}>
                            <h1 className="prog-products-hero__title">
                                Explore Our <br />
                                <span className="prog-products-hero__highlight">Programming Product</span>
                            </h1>
                            <p className="prog-products-hero__subtitle">
                                Discover the diverse works of our talented divisions. From advanced programming and secure networking to immersive multimedia creations we build digital solutions that define the future.
                            </p>
                            <div className="prog-products-hero__socials">
                                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="prog-products-social-btn">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                        <circle cx="17.5" cy="6.5" r="1.5"></circle>
                                    </svg>
                                </a>
                                <a href="mailto:contact@example.com" className="prog-products-social-btn">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                        <polyline points="22,6 12,13 2,6"></polyline>
                                    </svg>
                                </a>
                            </div>
                        </div>

                        <div className="prog-products-hero__icon">
                            <div className="prog-products-logo-box">
                                <img src={progLogo} alt="Programming Division Logo" className="prog-products-logo-img" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Products Section */}
                <section className="prog-products-section reveal" ref={productsRef as React.RefObject<HTMLElement>}>
                    <div className="container">
                        {/* Category Tabs */}
                        <div className="prog-products-tabs">
                            <h2 className="prog-products-section-title">Website & Mobile App</h2>
                            <div className="prog-products-tab-list">
                                {['Web', 'Mobile'].map(tab => (
                                    <button
                                        key={tab}
                                        className={`prog-products-tab ${activeTab === tab ? 'active' : ''}`}
                                        onClick={() => { setActiveTab(tab as 'Web' | 'Mobile'); setCurrentSlide(0); }}
                                    >
                                        {tab === 'Web' ? 'Website' : 'Mobile App'}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Product Carousel */}
                        <div className="prog-products-carousel-container">
                            {isLoading ? (
                                <div style={{ height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                                    Loading projects...
                                </div>
                            ) : filteredProducts.length > 0 ? (
                                <div className="prog-products-carousel-slider">
                                    {filteredProducts.map((product, idx) => {
                                        const diff = idx - currentSlide;
                                        const translateX = diff * 880; 
                                        const scale = diff === 0 ? 1 : 0.85;
                                        const opacity = diff === 0 ? 1 : 0.4;
                                        const zIndex = diff === 0 ? 10 : 1;
                                        const isActive = diff === 0;

                                        return (
                                            <div 
                                                key={product.id} 
                                                className={`prog-carousel-card ${isActive ? 'active' : ''}`}
                                                style={{
                                                    transform: `translate(calc(-50% + ${translateX}px), -50%) scale(${scale})`,
                                                    opacity,
                                                    zIndex,
                                                    pointerEvents: isActive ? 'auto' : 'none'
                                                }}
                                            >
                                                <div className="prog-carousel-card__left">
                                                    <span className="prog-carousel-card__tag">{product.category === 'Web' ? 'Website' : 'Mobile App'}</span>
                                                    <h3 className="prog-carousel-card__title">{product.name}</h3>
                                                    <p className="prog-carousel-card__date">{formatDate(product.creationDate)}</p>
                                                    <p className="prog-carousel-card__desc">{product.description}</p>
                                                    <div className="prog-carousel-card__actions">
                                                        {product.projectLink && (
                                                            <a 
                                                                href={product.projectLink} 
                                                                target="_blank" 
                                                                rel="noopener noreferrer" 
                                                                className="btn-primary"
                                                                style={{ textDecoration: 'none' }}
                                                            >
                                                                {product.category === 'Web' ? 'Visit Web' : 'Download App'}
                                                            </a>
                                                        )}
                                                        <button className="btn-link" onClick={() => openModal(product)}>Learn More</button>
                                                    </div>
                                                </div>
                                                <div className="prog-carousel-card__right">
                                                    <img src={getImageUrl(product.coverImage)} alt={product.name} />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div style={{ height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                                    No projects found for this category.
                                </div>
                            )}

                            {/* Carousel Controls */}
                            {filteredProducts.length > 0 && (
                                <>
                                    <button 
                                        className="carousel-nav-btn carousel-nav-btn--prev"
                                        onClick={handlePrev}
                                        disabled={currentSlide === 0}
                                    >
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"></polyline></svg>
                                    </button>
                                    <button 
                                        className="carousel-nav-btn carousel-nav-btn--next"
                                        onClick={handleNext}
                                        disabled={currentSlide === filteredProducts.length - 1}
                                    >
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
                                    </button>
                                    
                                    {/* Pagination Pill Indicators */}
                                    <div className="carousel-pill-indicators">
                                        {filteredProducts.map((_, i) => (
                                            <button
                                                key={i}
                                                className={`pill-indicator ${currentSlide === i ? 'active' : ''}`}
                                                onClick={() => setCurrentSlide(i)}
                                            />
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </section>

                {/* Tech Stack Section */}
                <section className="prog-products-techstack reveal" ref={techstackRef as React.RefObject<HTMLElement>}>
                    <div className="container">
                        <h2 className="prog-products-section-title text-center">Tech Stack</h2>
                        <p className="prog-products-section-subtitle text-center">Discover the cutting edge tools and frameworks that drive our innovation</p>
                        
                        <div className="tech-stack-wrapper">
                            <div className="tech-stack-grid">
                                {[...techStackIcons, ...techStackIcons].map((tech, idx) => (
                                    <div key={`${tech.name}-${idx}`} className="tech-stack-item">
                                        <div className="tech-stack-icon">
                                            <img src={tech.iconUrl} alt={tech.name} />
                                        </div>
                                        <p className="tech-stack-name">{tech.name}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Banner */}
                <section className="prog-products-cta reveal" ref={ctaRef as React.RefObject<HTMLElement>}>
                    <div className="container">
                        <div className="prog-products-cta__container">
                            <div className="prog-products-cta__decor">
                                <img src={decor1} alt="" className="prog-products-cta__decor-img decor-1" />
                                <img src={decor2} alt="" className="prog-products-cta__decor-img decor-2" />
                                <img src={decor3} alt="" className="prog-products-cta__decor-img decor-3" />
                            </div>
                            <div className="prog-products-cta__content">
                                <h2 className="prog-products-cta__title">Butuh Solusi Digital?</h2>
                                <p className="prog-products-cta__desc">
                                    Konsultasikan proyek Anda dan temukan solusi teknologi yang tepat bersama kami.
                                </p>
                                <a 
                                    href="https://www.instagram.com/neotelemetri.project" 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="btn-primary"
                                    style={{ textDecoration: 'none' }}
                                >
                                    Contact Us
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default ProgrammingProductsPage;

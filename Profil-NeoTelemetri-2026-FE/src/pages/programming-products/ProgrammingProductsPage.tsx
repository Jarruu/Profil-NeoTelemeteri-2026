import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import progLogo from '../../assets/ProgLogo.png';
import decor1 from '../../assets/image 7481.png';
import decor2 from '../../assets/image 7482.png';
import decor3 from '../../assets/image 7483.png';
import { useState } from 'react';
import ProjectModal from '../../components/ui/ProjectModal';
import { ALL_PROJECTS } from '../project-detail/ProjectDetailPage';
import type { Project } from '../project-detail/ProjectDetailPage';
import './ProgrammingProductsPage.css';

const products = [
    {
        id: 1,
        title: 'Portal Departemen TPB Unand',
        category: 'Website',
        date: 'Agustus 2025',
        description: 'Portal TPB adalah satu platform berbasis kurrikulum DBD yang mempermudah manajemen akademik...',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 2,
        title: 'Aplikasi Mobile TPB Unand',
        category: 'Mobile App',
        date: 'Juli 2025',
        description: 'Aplikasi mobile untuk mahasiswa TPB dengan fitur akademik dan komunikasi real-time...',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 3,
        title: 'Dashboard Analytics Unand',
        category: 'Website',
        date: 'Juni 2025',
        description: 'Dashboard analytics untuk monitoring data akademik dan statistik univesitas...',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 4,
        title: 'Sistem Informasi Perpustakaan',
        category: 'Website',
        date: 'Mei 2025',
        description: 'Sistem informasi manajemen perpustakaan dengan katalog digital dan peminjaman online...',
        image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 5,
        title: 'Learning Management System',
        category: 'Website',
        date: 'April 2025',
        description: 'Platform pembelajaran online dengan fitur kelas virtual, assignment, dan evaluasi...',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 6,
        title: 'HR Management App',
        category: 'Mobile App',
        date: 'Maret 2025',
        description: 'Aplikasi manajemen SDM untuk employee, payroll, dan attendance tracking...',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800'
    }
];

const techStackIcons = [
    { name: 'React', icon: '⚛️' },
    { name: 'Node.js', icon: '🟢' },
    { name: 'Python', icon: '🐍' },
    { name: 'MySQL', icon: '🗄️' },
    { name: 'MongoDB', icon: '🍃' },
    { name: 'Firebase', icon: '🔥' },
    { name: 'Docker', icon: '🐳' },
    { name: 'AWS', icon: '☁️' },
];

const ProgrammingProductsPage = () => {
    const [activeTab, setActiveTab] = useState('Website');
    const [currentSlide, setCurrentSlide] = useState(0);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    const filteredProducts = products.filter(p => p.category === activeTab);

    const handlePrev = () => {
        if (currentSlide > 0) setCurrentSlide(currentSlide - 1);
    };

    const handleNext = () => {
        if (currentSlide < filteredProducts.length - 1) setCurrentSlide(currentSlide + 1);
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
                        <div className="prog-products-hero__content">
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
                <section className="prog-products-section">
                    <div className="container">
                        {/* Category Tabs */}
                        <div className="prog-products-tabs">
                            <h2 className="prog-products-section-title">Website</h2>
                            <div className="prog-products-tab-list">
                                {['Website', 'Mobile App'].map(tab => (
                                    <button
                                        key={tab}
                                        className={`prog-products-tab ${activeTab === tab ? 'active' : ''}`}
                                        onClick={() => { setActiveTab(tab); setCurrentSlide(0); }}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Product Carousel */}
                        <div className="prog-products-carousel-container">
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
                                                <span className="prog-carousel-card__tag">{product.category}</span>
                                                <h3 className="prog-carousel-card__title">{product.title}</h3>
                                                <p className="prog-carousel-card__date">{product.date}</p>
                                                <p className="prog-carousel-card__desc">{product.description}</p>
                                                <div className="prog-carousel-card__actions">
                                                    <button className="btn-primary">Download App</button>
                                                    <button className="btn-link" onClick={() => setSelectedProject(ALL_PROJECTS.find(p => p.id === `prog-${product.id}`) ?? null)}>Learn More</button>
                                                </div>
                                            </div>
                                            <div className="prog-carousel-card__right">
                                                <img src={product.image} alt={product.title} />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Carousel Controls */}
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
                        </div>
                    </div>
                </section>

                {/* Tech Stack Section */}
                <section className="prog-products-techstack">
                    <div className="container">
                        <h2 className="prog-products-section-title text-center">Tech Stack</h2>
                        <p className="prog-products-section-subtitle text-center">Discover the cutting edge tools and frameworks that drive our innovation</p>
                        
                        <div className="tech-stack-wrapper">
                            <div className="tech-stack-grid">
                                {[...techStackIcons, ...techStackIcons].map((tech, idx) => (
                                    <div key={`${tech.name}-${idx}`} className="tech-stack-item">
                                        <div className="tech-stack-icon">{tech.icon}</div>
                                        <p className="tech-stack-name">{tech.name}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Banner */}
                <section className="prog-products-cta">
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

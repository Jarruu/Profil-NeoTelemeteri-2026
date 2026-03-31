import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPublicProjects } from '../../services/apiService';
import './PortfolioSection.css';

interface Project {
    id: string;
    name: string;
    division: string;
    coverImage: string;
    slug: string;
}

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

const PortfolioCard = ({ project, index }: { project: Project; index: number }) => {
    const ref = useReveal(100 * (index % 6)); // Delay based on index (limited to 6 per row)
    const imageUrl = project.coverImage 
        ? (project.coverImage.startsWith('http') ? project.coverImage : `http://localhost:3000${project.coverImage}`)
        : 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800';

    return (
        <div
            key={project.id}
            className="portfolio__item reveal"
            ref={ref}
        >
            <div className="portfolio__item-img">
                <img src={imageUrl} alt={project.name} className="portfolio__item-image-asset" />
                <div className="portfolio__item-overlay"></div>
            </div>
            <div className="portfolio__item-info">
                <h4 className="portfolio__item-title">{project.name}</h4>
                <span className="portfolio__item-subtitle">By {project.division} Division</span>
            </div>
        </div>
    );
};

const PortfolioSection = () => {
    const headerRef = useReveal(0);
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const data = await getPublicProjects();
                // We only want to show the first 6 projects on the landing page
                setProjects(data.slice(0, 6));
            } catch (error) {
                console.error('Error fetching projects:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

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
                    {loading ? (
                        <p>Loading projects...</p>
                    ) : (
                        projects.map((project, idx) => (
                            <PortfolioCard key={project.id} project={project} index={idx} />
                        ))
                    )}
                </div>
            </div>
        </section>
    );
};

export default PortfolioSection;

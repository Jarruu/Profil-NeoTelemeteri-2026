import { useParams, useNavigate } from 'react-router-dom';
import useScrollReveal from '../../hooks/useScrollReveal';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import './ProjectDetailPage.css';

// ─────────────────────────────────────────────
// Shared Project Data Store
// When backend is ready, replace this with an API call.
// ─────────────────────────────────────────────
export interface Project {
    id: string;
    title: string;
    date: string;
    category: string;
    coverImage: string;
    websiteUrl?: string;
    about: string;
    solution: string;
    techStack: { name: string; iconUrl: string }[];
}

export const ALL_PROJECTS: Project[] = [
    // ── PROGRAMMING ──
    {
        id: 'prog-1',
        title: 'Portal Departemen TPB Unand',
        date: 'Agustus 2025',
        category: 'Website',
        coverImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1400',
        websiteUrl: '#',
        about: 'Lorem ipsum dolor sit amet consectetur. Risus scelerisque semper nisi nisl. Consectetur nunc habitant lacus laoreet pellentesque eleifend. Vel risus amet odio mattis amet vitae. Sagittis faucibus diam platea tristique mauris urna. Eget vestibulum et faucibus nunc egestas. Diam diam ac viverra et sed id velit a. Pulvinar magna adipiscing mattis tellus nullam mauris cras. Proin sollicitudin amet molestie viverra elementum ut dolor interdum at.',
        solution: 'Lorem ipsum dolor sit amet consectetur. Risus scelerisque semper nisi nisl. Consectetur nunc habitant lacus laoreet pellentesque eleifend. Vel risus amet odio mattis amet vitae. Sagittis faucibus diam platea tristique mauris urna. Eget vestibulum et faucibus nunc egestas. Diam diam ac viverra et sed id velit a. Cursus accumsan at molestie gravida sit orci sed.',
        techStack: [
            { name: 'Laravel', iconUrl: 'https://cdn.worldvectorlogo.com/logos/laravel-2.svg' },
            { name: 'MySQL', iconUrl: 'https://cdn.worldvectorlogo.com/logos/mysql-6.svg' },
            { name: 'JavaScript', iconUrl: 'https://cdn.worldvectorlogo.com/logos/javascript-1.svg' },
        ],
    },
    {
        id: 'prog-2',
        title: 'Aplikasi Mobile TPB Unand',
        date: 'Juli 2025',
        category: 'Mobile App',
        coverImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=1400',
        about: 'Lorem ipsum dolor sit amet consectetur. Risus scelerisque semper nisi nisl. Consectetur nunc habitant lacus laoreet pellentesque eleifend. Vel risus amet odio mattis amet vitae.',
        solution: 'Lorem ipsum dolor sit amet consectetur. Cursus accumsan at molestie gravida sit orci sed. Enim ultricies vulputate hac fringilla ac euismod sapien vel laoreet.',
        techStack: [
            { name: 'React Native', iconUrl: 'https://cdn.worldvectorlogo.com/logos/react-2.svg' },
            { name: 'Firebase', iconUrl: 'https://cdn.worldvectorlogo.com/logos/firebase-1.svg' },
        ],
    },
    {
        id: 'prog-3',
        title: 'Dashboard Analytics Unand',
        date: 'Juni 2025',
        category: 'Website',
        coverImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1400',
        about: 'Lorem ipsum dolor sit amet consectetur. Risus scelerisque semper nisi nisl. Consectetur nunc habitant lacus laoreet pellentesque eleifend.',
        solution: 'Lorem ipsum dolor sit amet consectetur. Cursus accumsan at molestie gravida sit orci sed.',
        techStack: [
            { name: 'Vue.js', iconUrl: 'https://cdn.worldvectorlogo.com/logos/vue-9.svg' },
            { name: 'Python', iconUrl: 'https://cdn.worldvectorlogo.com/logos/python-5.svg' },
        ],
    },
    {
        id: 'prog-4',
        title: 'Sistem Informasi Perpustakaan',
        date: 'Mei 2025',
        category: 'Website',
        coverImage: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1400',
        about: 'Lorem ipsum dolor sit amet consectetur.',
        solution: 'Lorem ipsum dolor sit amet consectetur.',
        techStack: [
            { name: 'Laravel', iconUrl: 'https://cdn.worldvectorlogo.com/logos/laravel-2.svg' },
            { name: 'MySQL', iconUrl: 'https://cdn.worldvectorlogo.com/logos/mysql-6.svg' },
        ],
    },
    {
        id: 'prog-5',
        title: 'Learning Management System',
        date: 'April 2025',
        category: 'Website',
        coverImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1400',
        about: 'Lorem ipsum dolor sit amet consectetur.',
        solution: 'Lorem ipsum dolor sit amet consectetur.',
        techStack: [
            { name: 'React', iconUrl: 'https://cdn.worldvectorlogo.com/logos/react-2.svg' },
            { name: 'Node.js', iconUrl: 'https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg' },
        ],
    },
    {
        id: 'prog-6',
        title: 'HR Management App',
        date: 'Maret 2025',
        category: 'Mobile App',
        coverImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1400',
        about: 'Lorem ipsum dolor sit amet consectetur.',
        solution: 'Lorem ipsum dolor sit amet consectetur.',
        techStack: [
            { name: 'Flutter', iconUrl: 'https://cdn.worldvectorlogo.com/logos/flutter.svg' },
            { name: 'Firebase', iconUrl: 'https://cdn.worldvectorlogo.com/logos/firebase-1.svg' },
        ],
    },

    // ── MULTIMEDIA ──
    {
        id: 'mmd-1',
        title: 'Brand Identity Design',
        date: 'Agustus 2025',
        category: 'UI/UX',
        coverImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=1400',
        about: 'Lorem ipsum dolor sit amet consectetur. Risus scelerisque semper nisi nisl.',
        solution: 'Lorem ipsum dolor sit amet consectetur.',
        techStack: [
            { name: 'Figma', iconUrl: 'https://cdn.worldvectorlogo.com/logos/figma-1.svg' },
            { name: 'Illustrator', iconUrl: 'https://cdn.worldvectorlogo.com/logos/adobe-illustrator-cc-3.svg' },
        ],
    },
    {
        id: 'mmd-2',
        title: 'Product Photography',
        date: 'Juli 2025',
        category: 'Video Editing',
        coverImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=1400',
        about: 'Lorem ipsum dolor sit amet consectetur.',
        solution: 'Lorem ipsum dolor sit amet consectetur.',
        techStack: [
            { name: 'Lightroom', iconUrl: 'https://cdn.worldvectorlogo.com/logos/adobe-lightroom-cc.svg' },
            { name: 'Photoshop', iconUrl: 'https://cdn.worldvectorlogo.com/logos/adobe-photoshop-2.svg' },
        ],
    },
    {
        id: 'mmd-3',
        title: 'Animated Video Production',
        date: 'Juni 2025',
        category: '3D',
        coverImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=1400',
        about: 'Lorem ipsum dolor sit amet consectetur.',
        solution: 'Lorem ipsum dolor sit amet consectetur.',
        techStack: [
            { name: 'Blender', iconUrl: 'https://cdn.worldvectorlogo.com/logos/blender-2.svg' },
            { name: 'After Effects', iconUrl: 'https://cdn.worldvectorlogo.com/logos/after-effects-cc.svg' },
        ],
    },
    {
        id: 'mmd-4',
        title: 'Motion Graphics',
        date: 'Mei 2025',
        category: '3D',
        coverImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=1400',
        about: 'Lorem ipsum dolor sit amet consectetur.',
        solution: 'Lorem ipsum dolor sit amet consectetur.',
        techStack: [
            { name: 'After Effects', iconUrl: 'https://cdn.worldvectorlogo.com/logos/after-effects-cc.svg' },
        ],
    },
    {
        id: 'mmd-5',
        title: 'User Interface Design',
        date: 'April 2025',
        category: 'UI/UX',
        coverImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=1400',
        about: 'Lorem ipsum dolor sit amet consectetur.',
        solution: 'Lorem ipsum dolor sit amet consectetur.',
        techStack: [
            { name: 'Figma', iconUrl: 'https://cdn.worldvectorlogo.com/logos/figma-1.svg' },
        ],
    },
    {
        id: 'mmd-6',
        title: 'Video Editing & Post Production',
        date: 'Maret 2025',
        category: 'Video Editing',
        coverImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=1400',
        about: 'Lorem ipsum dolor sit amet consectetur.',
        solution: 'Lorem ipsum dolor sit amet consectetur.',
        techStack: [
            { name: 'Premiere Pro', iconUrl: 'https://cdn.worldvectorlogo.com/logos/premiere-pro-cc.svg' },
        ],
    },

    // ── SKJ ──
    {
        id: 'skj-1',
        title: 'Network Security System',
        date: 'Agustus 2025',
        category: 'Proxmox VE',
        coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=1400',
        about: 'Lorem ipsum dolor sit amet consectetur. Risus scelerisque semper nisi nisl.',
        solution: 'Lorem ipsum dolor sit amet consectetur.',
        techStack: [
            { name: 'Proxmox VE', iconUrl: 'https://cdn.worldvectorlogo.com/logos/proxmox.svg' },
            { name: 'Linux', iconUrl: 'https://cdn.worldvectorlogo.com/logos/linux-tux-1.svg' },
        ],
    },
    {
        id: 'skj-2',
        title: 'Data Center Management',
        date: 'Juli 2025',
        category: 'Proxmox VE',
        coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=1400',
        about: 'Lorem ipsum dolor sit amet consectetur.',
        solution: 'Lorem ipsum dolor sit amet consectetur.',
        techStack: [
            { name: 'Proxmox VE', iconUrl: 'https://cdn.worldvectorlogo.com/logos/proxmox.svg' },
        ],
    },
    {
        id: 'skj-3',
        title: 'Cloud Infrastructure',
        date: 'Juni 2025',
        category: 'Docker',
        coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=1400',
        about: 'Lorem ipsum dolor sit amet consectetur.',
        solution: 'Lorem ipsum dolor sit amet consectetur.',
        techStack: [
            { name: 'Docker', iconUrl: 'https://cdn.worldvectorlogo.com/logos/docker.svg' },
        ],
    },
    {
        id: 'skj-4',
        title: 'Network Monitoring Suite',
        date: 'Mei 2025',
        category: 'Docker',
        coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=1400',
        about: 'Lorem ipsum dolor sit amet consectetur.',
        solution: 'Lorem ipsum dolor sit amet consectetur.',
        techStack: [
            { name: 'Docker', iconUrl: 'https://cdn.worldvectorlogo.com/logos/docker.svg' },
        ],
    },
    {
        id: 'skj-5',
        title: 'Disaster Recovery System',
        date: 'April 2025',
        category: 'Nextcloud',
        coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=1400',
        about: 'Lorem ipsum dolor sit amet consectetur.',
        solution: 'Lorem ipsum dolor sit amet consectetur.',
        techStack: [
            { name: 'Nextcloud', iconUrl: 'https://cdn.worldvectorlogo.com/logos/nextcloud.svg' },
        ],
    },
    {
        id: 'skj-6',
        title: 'Network Automation Platform',
        date: 'Maret 2025',
        category: 'Nextcloud',
        coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=1400',
        about: 'Lorem ipsum dolor sit amet consectetur.',
        solution: 'Lorem ipsum dolor sit amet consectetur.',
        techStack: [
            { name: 'Nextcloud', iconUrl: 'https://cdn.worldvectorlogo.com/logos/nextcloud.svg' },
        ],
    },
];

// ─────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────
const ProjectDetailPage = () => {
    const { projectId } = useParams<{ projectId: string }>();
    const navigate = useNavigate();

    const coverRef = useScrollReveal();
    const headerRef = useScrollReveal();
    const aboutRef = useScrollReveal();
    const solutionRef = useScrollReveal();
    const techRef = useScrollReveal();

    const project = ALL_PROJECTS.find(p => p.id === projectId);

    if (!project) {
        return (
            <div className="proj-detail-wrapper">
                <Navbar />
                <main className="proj-detail-main">
                    <div className="container proj-detail-not-found">
                        <h2>Project tidak ditemukan.</h2>
                        <button className="proj-detail-back-btn" onClick={() => navigate(-1)}>← Kembali</button>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="proj-detail-wrapper">
            <Navbar />

            <main className="proj-detail-main">
                <div className="container">
                    {/* Back button */}
                    <button className="proj-detail-back-btn" onClick={() => navigate(-1)}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <polyline points="15 18 9 12 15 6" />
                        </svg>
                        Kembali
                    </button>

                    {/* Cover Image */}
                    <div className="proj-detail-cover reveal" ref={coverRef as React.RefObject<HTMLDivElement>}>
                        <img src={project.coverImage} alt={project.title} className="proj-detail-cover__img" />
                    </div>

                    {/* Title block */}
                    <div className="proj-detail-header reveal" ref={headerRef as React.RefObject<HTMLDivElement>}>
                        <div className="proj-detail-header__left">
                            <h1 className="proj-detail-title">{project.title}</h1>
                            <p className="proj-detail-date">{project.date}</p>
                        </div>
                        <div className="proj-detail-header__right">
                            {project.websiteUrl && (
                                <a
                                    href={project.websiteUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="proj-detail-website-btn"
                                >
                                    Website
                                </a>
                            )}
                            <span className="proj-detail-badge">{project.category}</span>
                        </div>
                    </div>

                    <hr className="proj-detail-divider" />

                    {/* Content Body */}
                    <div className="proj-detail-body">
                        {/* About the Project */}
                        <section className="proj-detail-section reveal" ref={aboutRef as React.RefObject<HTMLElement>}>
                            <div className="proj-detail-section__bg-grid" />
                            <div className="proj-detail-section__content">
                                <h2 className="proj-detail-section-title">About the Project</h2>
                                <p className="proj-detail-section-text">{project.about}</p>
                            </div>
                        </section>

                        {/* The Solution */}
                        <section className="proj-detail-section reveal" ref={solutionRef as React.RefObject<HTMLElement>}>
                            <div className="proj-detail-section__bg-grid" />
                            <div className="proj-detail-section__content">
                                <h2 className="proj-detail-section-title">The Solution</h2>
                                <p className="proj-detail-section-text">{project.solution}</p>
                            </div>
                        </section>

                        {/* Tech Stack */}
                        <section className="proj-detail-techstack reveal" ref={techRef as React.RefObject<HTMLElement>}>
                            <h2 className="proj-detail-section-title">Tech Stack</h2>
                            <div className="proj-detail-techstack__grid">
                                {project.techStack.map((tech) => (
                                    <div key={tech.name} className="proj-detail-tech-item">
                                        <img
                                            src={tech.iconUrl}
                                            alt={tech.name}
                                            className="proj-detail-tech-icon"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).style.display = 'none';
                                            }}
                                        />
                                        <span className="proj-detail-tech-name">{tech.name}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default ProjectDetailPage;

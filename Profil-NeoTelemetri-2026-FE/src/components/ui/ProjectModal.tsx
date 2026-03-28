import { useEffect } from 'react';
import type { Project } from '../../pages/project-detail/ProjectDetailPage';
import './ProjectModal.css';

interface ProjectModalProps {
    project: Project | null;
    onClose: () => void;
}

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
    // Close on Escape key
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        if (project) {
            document.addEventListener('keydown', handleKey);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleKey);
            document.body.style.overflow = '';
        };
    }, [project, onClose]);

    if (!project) return null;

    return (
        <div className="proj-modal__backdrop" onClick={onClose}>
            <div
                className="proj-modal__box"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Top row: badge + close */}
                <div className="proj-modal__topbar">
                    <span className="proj-modal__badge">{project.category}</span>
                    <button className="proj-modal__close" onClick={onClose} aria-label="Close">
                        ✕
                    </button>
                </div>

                {/* Title & date */}
                <h2 className="proj-modal__title">{project.title}</h2>
                <p className="proj-modal__date">{project.date}</p>

                {/* About the Project */}
                <h3 className="proj-modal__section-title">About the Project</h3>
                <p className="proj-modal__about">{project.about}</p>

                {/* Tech Stack (optional compact row) */}
                {project.techStack.length > 0 && (
                    <div className="proj-modal__stack">
                        {project.techStack.map((t) => (
                            <div key={t.name} className="proj-modal__stack-item">
                                <img
                                    src={t.iconUrl}
                                    alt={t.name}
                                    className="proj-modal__stack-icon"
                                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                />
                                <span className="proj-modal__stack-name">{t.name}</span>
                            </div>
                        ))}
                    </div>
                )}

                {/* Action buttons */}
                <div className="proj-modal__actions">
                    {project.websiteUrl && (
                        <a
                            href={project.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="proj-modal__cta"
                        >
                            Visit Website
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProjectModal;

import { useRef, useEffect } from 'react';
import './AboutSection.css';

const objectives = [
    'Membentuk pribadi mandiri yang menguasai teknologi informasi di Universitas Andalas',
    'Sebagai wadah kegiatan perencanaan, pengorganisasian dan pelaksanaan kegiatan teknologi informasi di Universitas Andalas',
    'Membudayakan profesionalisme kerja',
    'Meningkatkan intelektual civitas akademika di bidang teknologi informasi',
    'Menjadi motor penggerak teknologi informasi di Universitas Andalas',
    'Menumbuhkan rasa memiliki pada civitas akademika terhadap kegiatan yang diadakan oleh UKM Neo Telemetri',
    'Mewujudukan Tri Dharma Perguruan Tinggi dengan berlandaskan teknologi informasi',
];

// Helper hook — satu elemen, satu ref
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

const AboutSection = () => {
    const tagRef      = useReveal(0);
    const titleRef    = useReveal(120);
    const visionRef   = useReveal(240);
    const missionRef  = useReveal(360);

    return (
        <section className="about" id="about">
            <div className="container">

                {/* Tag */}
                <p className="about__tag reveal" ref={tagRef as React.RefObject<HTMLParagraphElement>}>THE FOUNDATION</p>

                {/* Header */}
                <div className="about__header">
                    <h2 className="about__title reveal" ref={titleRef as React.RefObject<HTMLHeadingElement>}>About Us</h2>
                </div>

                {/* Vision Section */}
                <div className="about__vision reveal" ref={visionRef as React.RefObject<HTMLDivElement>}>
                    <div className="about__vision-left">
                        <p className="about__vision-tag">OUR VISION</p>
                        <div className="about__vision-divider" />
                        <h3 className="about__vision-title">
                            Mewujudkan kampus Universitas Andalas yang berwawasan teknologi informasi.
                        </h3>
                    </div>
                    <div className="about__vision-right">
                        <p className="about__vision-desc">
                            As a dynamic technology-driven community, Neo Telemetri provides a
                            structured environment where students transform ideas into innovative
                            solutions. By integrating strategic projects, skill development programs,
                            and collaborative initiatives, we cultivate future-ready talents who
                            contribute to technological advancement within the academic ecosystem.
                        </p>
                    </div>
                </div>

                {/* Mission Card */}
                <div className="about__card reveal" ref={missionRef as React.RefObject<HTMLDivElement>}>
                    {/* Left: Mission label */}
                    <div className="about__card-left">
                        <p className="about__mission-tag">OUR MISSION</p>
                        <div className="about__mission-divider" />
                        <h3 className="about__mission-title">Our Core Objectives</h3>
                    </div>

                    {/* Right: Objectives list */}
                    <ul className="about__objectives">
                        {objectives.map((obj, i) => (
                            <li key={i} className="about__objective-item">
                                <span className="about__objective-icon">✦</span>
                                <span>{obj}</span>
                            </li>
                        ))}
                    </ul>
                </div>

            </div>
        </section>
    );
};

export default AboutSection;

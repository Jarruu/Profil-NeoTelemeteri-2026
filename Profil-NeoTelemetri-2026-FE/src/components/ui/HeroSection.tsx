import heroImg from '../../assets/LATAR.png';
import './HeroSection.css';

const HeroSection = () => {
    return (
        <section className="hero" id="hero">
            {/* Ambient Moving Light */}
            <div className="hero__ambient-light hero__ambient-light--1" />

            {/* Background */}
            <div className="hero__bg">
                <img src={heroImg} alt="" className="hero__bg-img" />
                <div className="hero__bg-overlay" />
            </div>

            <div className="container hero__content">
                {/* Title */}
                <h1 className="hero__title">
                    <span className="hero__title-normal">Empower </span>
                    <span className="hero__title-normal">The Future</span>
                    <span className="hero__title-normal"> with</span>
                    <br />
                    <span className="hero__title-highlight">Neo Telemetri</span>
                </h1>

                {/* Subtitle */}
                <p className="hero__subtitle">
                    A leading IT student organization at Andalas University committed to fostering innovation, technical excellence, and impactful solutions
                </p>

                {/* CTA */}
                <a href="#about" className="hero__cta-btn">
                    Discover More
                </a>
            </div>
        </section>
    );
};

export default HeroSection;

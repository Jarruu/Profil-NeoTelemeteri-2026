import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import skjLogo from '../../assets/SKJLogo.png';
import useScrollReveal from '../../hooks/useScrollReveal';
import './SKJPage.css';

const subDivisions = [
    {
        id: 'system',
        title: 'System Engineering',
        tag: 'SUB DIVISION',
        description: 'Building and maintaining the core computing infrastructure. We manage servers, optimize operating systems, and ensure the reliability of the hardwares that power our digital solutions.',
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1200',
        imageAlt: 'Server racks in a data center',
        reverse: false
    },
    {
        id: 'network',
        title: 'Network Engineering',
        tag: 'SUB DIVISION',
        description: 'Connecting systems and securing data flows. We design, implement, and maintain computer networks, focusing on high availability, security protocols, and efficient data routing.',
        image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=1200',
        imageAlt: 'Close up of ethernet cables in a switch',
        reverse: true 
    }
];

const AnimatedRow = ({ item }: { item: typeof subDivisions[0] }) => {
    const textRef = useScrollReveal();
    const visualRef = useScrollReveal();

    return (
        <div className={`skj-row ${item.reverse ? 'skj-row--reverse' : ''}`}>
            <div 
                ref={textRef as React.RefObject<HTMLDivElement>} 
                className={`skj-row__text ${item.reverse ? 'reveal-right' : 'reveal-left'}`}
            >
                <p className="skj-row__tag">{item.tag}</p>
                <h2 className="skj-row__title">{item.title}</h2>
                <p className="skj-row__desc">{item.description}</p>
            </div>
            <div 
                ref={visualRef as React.RefObject<HTMLDivElement>} 
                className={`skj-row__visual ${item.reverse ? 'reveal-left' : 'reveal-right'}`}
            >
                <img src={item.image} alt={item.imageAlt} className="skj-row__img" />
            </div>
        </div>
    );
};

const SKJPage = () => {
    return (
        <div className="skj-page-wrapper">
            <Navbar />
            
            <main className="skj-main">
                {/* Hero Section */}
                <section className="skj-hero">
                    {/* Background Grid Pattern */}
                    <div className="skj-hero__bg-grid"></div>

                    <div className="container skj-hero__container">
                        <div className="skj-hero__logo-wrapper">
                            <div className="skj-hero__logo-box">
                                <img src={skjLogo} alt="Logo Sistem Komputer & Jaringan" className="skj-hero__logo-img" />
                            </div>
                        </div>

                        <h1 className="skj-hero__title">SISTEM KOMPUTER &amp; JARINGAN</h1>
                        <p className="skj-hero__subtitle">
                            The backbone of our technological infrastructure. The Sistem Komputer &amp; Jaringan division focuses on the hardware, servers, and network architectures that keep our operations connected and secure.
                        </p>
                    </div>
                </section>

                {/* Sub Divisions Section */}
                <section className="skj-subdiv">
                    <div className="container skj-subdiv__container">
                        {subDivisions.map((item) => (
                            <AnimatedRow key={item.id} item={item} />
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default SKJPage;

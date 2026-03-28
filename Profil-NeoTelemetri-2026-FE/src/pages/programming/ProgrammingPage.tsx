import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import progLogo from '../../assets/ProgLogo.png';
import useScrollReveal from '../../hooks/useScrollReveal';
import './ProgrammingPage.css';

const subDivisions = [
    {
        id: 'mobile',
        title: 'Mobile Programming',
        tag: 'SUB DIVISION',
        description: 'Building the next generation of mobile experiences. We develop fast, scalable, and responsive applications natively and cross-platform for both iOS and Android ecosystems.',
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=1200', 
        imageAlt: 'Mobile app development on smartphone',
        reverse: false
    },
    {
        id: 'web',
        title: 'Web Programming',
        tag: 'SUB DIVISION',
        description: 'Architecting dynamic and robust web applications. From complex backend architectures to interactive frontend interfaces, we build solutions that run the internet.',
        image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200', 
        imageAlt: 'Laptop showing code on screen',
        reverse: true 
    },
    {
        id: 'ml',
        title: 'Machine Learning',
        tag: 'SUB DIVISION',
        description: 'Empowering software with intelligence. We explore data science, train predictive models, and implement AI solutions to solve complex real-world problems.',
        image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=1200', 
        imageAlt: 'Data science graphs and code on monitor',
        reverse: false
    }
];

// Komponen helper agar setiap row memiliki observer tersendiri
const AnimatedRow = ({ item }: { item: typeof subDivisions[0] }) => {
    const textRef = useScrollReveal();
    const visualRef = useScrollReveal();

    return (
        <div className={`prog-row ${item.reverse ? 'prog-row--reverse' : ''}`}>
            {/* Animasi teks terbalik arah berdasar posisi */}
            <div 
                ref={textRef as React.RefObject<HTMLDivElement>} 
                className={`prog-row__text ${item.reverse ? 'reveal-right' : 'reveal-left'}`}
            >
                <p className="prog-row__tag">{item.tag}</p>
                <h2 className="prog-row__title">{item.title}</h2>
                <p className="prog-row__desc">{item.description}</p>
            </div>

            {/* Animasi gambar terbalik arah berdasar posisi */}
            <div 
                ref={visualRef as React.RefObject<HTMLDivElement>} 
                className={`prog-row__visual ${item.reverse ? 'reveal-left' : 'reveal-right'}`}
            >
                <img src={item.image} alt={item.imageAlt} className="prog-row__img" />
            </div>
        </div>
    );
};

const ProgrammingPage = () => {
    return (
        <div className="prog-page-wrapper">
            <Navbar />
            
            <main className="prog-main">
                {/* Hero Section */}
                <section className="prog-hero">
                    {/* Background Grid Pattern */}
                    <div className="prog-hero__bg-grid"></div>

                    <div className="container prog-hero__container">
                        <div className="prog-hero__logo-wrapper">
                            {/* Logo Programming */}
                            <div className="prog-hero__logo-box">
                                <img src={progLogo} alt="Logo Programming" className="prog-hero__logo-img" />
                            </div>
                        </div>

                        <h1 className="prog-hero__title">PROGRAMMING</h1>
                        <p className="prog-hero__subtitle">
                            The Programming Division is the backbone of logical innovation.
                            We write clean code, solve complex problems, and build robust software and applications.
                        </p>
                    </div>
                </section>

                {/* Sub Divisions Section */}
                <section className="prog-subdiv">
                    <div className="container prog-subdiv__container">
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

export default ProgrammingPage;

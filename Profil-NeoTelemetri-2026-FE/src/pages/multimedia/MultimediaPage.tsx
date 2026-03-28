import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import mmdLogo from '../../assets/MMDLogo.png';
import useScrollReveal from '../../hooks/useScrollReveal';
import './MultimediaPage.css';

const subDivisions = [
    {
        id: 'uiux',
        title: 'UI/UX Design',
        tag: 'SUB DIVISION',
        description: 'Crafting the future of digital interaction. We blend aesthetics with functionality to create intuitive interfaces and seamless user journeys.',
        image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=1200', 
        imageAlt: 'UI/UX Monitor setup',
        reverse: false
    },
    {
        id: '3d',
        title: '3D Design',
        tag: 'SUB DIVISION',
        description: 'Bringing imagination into the third dimension. We build detailed digital assets, from realistic product visualizations to complex environment designs.',
        image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200', 
        imageAlt: '3D modeling on laptop',
        reverse: true 
    },
    {
        id: 'video',
        title: 'Video Editing',
        tag: 'SUB DIVISION',
        description: 'The art of cinematic motion. We transform raw footage into compelling visual narratives that capture attention and deliver impact.',
        image: 'https://images.unsplash.com/photo-1574717024453-354056afd6fc?auto=format&fit=crop&q=80&w=1200', 
        imageAlt: 'Video editing timeline on monitor',
        reverse: false
    }
];

// Komponen helper agar setiap row memiliki observer (hook useRef) tersendiri
const AnimatedRow = ({ item }: { item: typeof subDivisions[0] }) => {
    const textRef = useScrollReveal();
    const visualRef = useScrollReveal();

    return (
        <div className={`mmd-row ${item.reverse ? 'mmd-row--reverse' : ''}`}>
            {/* Jika reverse=true (teks di kanan), berarti teks muncul dari kanan (reveal-right). Sebaliknya reveal-left */}
            <div 
                ref={textRef as React.RefObject<HTMLDivElement>} 
                className={`mmd-row__text ${item.reverse ? 'reveal-right' : 'reveal-left'}`}
            >
                <p className="mmd-row__tag">{item.tag}</p>
                <h2 className="mmd-row__title">{item.title}</h2>
                <p className="mmd-row__desc">{item.description}</p>
            </div>

            {/* Jika reverse=true (gambar di kiri), berarti gambar muncul dari kiri (reveal-left). Sebaliknya reveal-right */}
            <div 
                ref={visualRef as React.RefObject<HTMLDivElement>} 
                className={`mmd-row__visual ${item.reverse ? 'reveal-left' : 'reveal-right'}`}
            >
                <img src={item.image} alt={item.imageAlt} className="mmd-row__img" />
            </div>
        </div>
    );
};

const MultimediaPage = () => {
    return (
        <div className="mmd-page-wrapper">
            <Navbar />
            
            <main className="mmd-main">
                {/* Hero Section */}
                <section className="mmd-hero">
                    {/* Background Grid Pattern */}
                    <div className="mmd-hero__bg-grid"></div>

                    <div className="container mmd-hero__container">
                        <div className="mmd-hero__logo-wrapper">
                            {/* SVG Placeholder diganti dengan logo image asli */}
                            <div className="mmd-hero__logo-box">
                                <img src={mmdLogo} alt="Logo Multimedia & Design" className="mmd-hero__logo-img" />
                            </div>
                        </div>

                        <h1 className="mmd-hero__title">MULTIMEDIA &amp; DESIGN</h1>
                        <p className="mmd-hero__subtitle">
                            The Multimedia &amp; Design Division serves as the creative heartbeat of our organization. We are dedicated to bridging the gap between human emotion and digital interfaces by mastering the art of visual communication.
                        </p>
                    </div>
                </section>

                {/* Sub Divisions Section */}
                <section className="mmd-subdiv">
                    <div className="container mmd-subdiv__container">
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

export default MultimediaPage;

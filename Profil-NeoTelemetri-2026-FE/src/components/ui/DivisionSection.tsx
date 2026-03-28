import { useNavigate } from 'react-router-dom';
import './DivisionSection.css';
import progFrame from '../../assets/Frame 2147226597.png';
import mmdFrame from '../../assets/Frame 2147226597 (1).png';
import skjFrame from '../../assets/Frame 2147226597 (2).png';

const DivisionSection = () => {
    const navigate = useNavigate();

    return (
        <section className="division" id="division">
            {/* Background Grid */}
            <div className="division__bg-grid"></div>
            
            <div className="container division__container">
                <div className="division__header">
                    <p className="division__tag">THE ENGINE</p>
                    <h2 className="division__title">Our Division</h2>
                    <p className="division__subtitle">
                        The driving force behind execution, where skills are refined and ideas are transformed into action.
                    </p>
                </div>

                {/* Kartu Divisi Native HTML/CSS */}
                <div className="division__content">
                    <div className="division__grid">
                        
                        {/* Card 1: Programming */}
                        <div className="division__card" onClick={() => navigate('/division/programming')}>
                            <div className="division__card-glow"></div>
                            <img src={progFrame} alt="Programming Division" className="division__card-image" />
                        </div>

                        {/* Card 2: Multimedia & Design */}
                        <div className="division__card" onClick={() => navigate('/division/multimedia')}>
                            <div className="division__card-glow"></div>
                            <img src={mmdFrame} alt="Multimedia & Design Division" className="division__card-image" />
                        </div>

                        {/* Card 3: Sistem Komputer & Jaringan */}
                        <div className="division__card" onClick={() => navigate('/division/sistem-komputer')}>
                            <div className="division__card-glow"></div>
                            <img src={skjFrame} alt="Sistem Komputer & Jaringan Division" className="division__card-image" />
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default DivisionSection;

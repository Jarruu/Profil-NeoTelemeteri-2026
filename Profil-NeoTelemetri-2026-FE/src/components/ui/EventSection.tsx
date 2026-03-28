import './EventSection.css';

const events = [
    {
        id: 1,
        title: 'MEET AND GREET',
        subtitle: 'UKM NEO TELEMETRI',
        image: 'https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 2,
        title: 'FIRETECH',
        subtitle: 'UKM NEO TELEMETRI',
        image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 3,
        title: 'BBMK',
        subtitle: 'UKM NEO TELEMETRI',
        image: 'https://images.unsplash.com/photo-1523580494112-071d441110bf?auto=format&fit=crop&q=80&w=800'
    },
];

const EventSection = () => {
    // Menggandakan array events untuk membuat ilusi rotasi tak terbatas
    const duplicatedEvents = [...events, ...events, ...events];

    return (
        <section className="event" id="event">
            <div className="container">
                <div className="event__header">
                    <p className="event__tag">THE MOVEMENT</p>
                    <h2 className="event__title">Our Event</h2>
                    <p className="event__subtitle">
                        The manifestation of collaboration and innovation, bringing knowledge and creativity into real impact.
                    </p>
                </div>

                <div className="event__marquee-wrapper">
                    <div className="event__marquee-track">
                        {duplicatedEvents.map((ev, idx) => (
                            <div key={`${ev.id}-${idx}`} className="event__card">
                                <img src={ev.image} alt={ev.title} className="event__card-bg" />
                                <div className="event__card-overlay">
                                    <div className="event__card-content">
                                        <h3 className="event__card-title">{ev.title}</h3>
                                        <p className="event__card-subtitle">{ev.subtitle}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EventSection;

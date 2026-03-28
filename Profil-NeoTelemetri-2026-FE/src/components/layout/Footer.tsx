import './Footer.css';
import NeoLogo from '../../assets/Neo-Telemetri-removebg-PUTIH 1.png';

const Footer = () => {
    return (
        <footer className="footer" id="contact">
            <div className="container footer__container">
                <div className="footer__top">
                    {/* Bagian Kiri */}
                    <div className="footer__left">
                        {/* Jika ingin memakai gambar logo langsung atau SVG, saat ini pakai style teks */}
                        <div className="footer__logo-img">
                            <img src={NeoLogo} alt="Logo Neo Telemetri" />
                        </div>

                        <p className="footer__org-type">Unit Kegiatan Mahasiswa</p>
                        <h2 className="footer__brand-title">Neo Telemetri</h2>
                        
                        <div className="footer__location">
                            <span className="footer__loc-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>
                            </span>
                            <span className="footer__loc-text">PKM Universitas Andalas Lantai 2</span>
                        </div>
                    </div>

                    {/* Garis Pembatas Vertikal Khusus Desktop */}
                    <div className="footer__divider"></div>

                    {/* Bagian Kanan */}
                    <div className="footer__right">
                        <div className="footer__social-col">
                            {/* Instagram */}
                            <a href="https://www.instagram.com/neotelemetri" target="_blank" rel="noopener noreferrer" className="footer__social-link">
                                <div className="footer__social-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#050810" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                                    </svg>
                                </div>
                                <span>@neotelemetri</span>
                            </a>
                            {/* X / Twitter */}
                            <a href="https://x.com/neotelemetri" target="_blank" rel="noopener noreferrer" className="footer__social-link">
                                <div className="footer__social-icon">
                                    {/* X icon simplified */}
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#050810" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
                                    </svg>
                                </div>
                                <span>@neotelemetri</span>
                            </a>
                            {/* YouTube */}
                            <a href="https://youtube.com/@neotelemetri" target="_blank" rel="noopener noreferrer" className="footer__social-link">
                                <div className="footer__social-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#050810" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                                    </svg>
                                </div>
                                <span>UKM Neo Telemetri</span>
                            </a>
                        </div>
                        <div className="footer__social-col">
                            {/* Email */}
                            <a href="mailto:neotelemetri.unand@gmail.com" className="footer__social-link">
                                <div className="footer__social-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#050810" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline>
                                    </svg>
                                </div>
                                <span>neotelemetri.unand@gmail.com</span>
                            </a>
                            {/* Facebook */}
                            <a href="https://facebook.com/neotelemetri" target="_blank" rel="noopener noreferrer" className="footer__social-link">
                                <div className="footer__social-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#050810" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                                    </svg>
                                </div>
                                <span>UKM Neo Telemetri</span>
                            </a>
                            {/* LinkedIn */}
                            <a href="https://linkedin.com/company/neotelemetri" target="_blank" rel="noopener noreferrer" className="footer__social-link">
                                <div className="footer__social-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#050810" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle>
                                    </svg>
                                </div>
                                <span>Neo Telemetri</span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Garis Horizontal Bawah */}
                <div className="footer__bottom">
                    <p className="footer__copyright">
                        Copyright &copy; Neo Telemetri 2026. All rights reserved
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

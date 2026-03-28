import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';
import bitmapImg from '../../../assets/Bitmap.png';
import logoNeo from '../../../assets/Neo-Telemetri-removebg-PUTIH 1.png';
import { login } from '../../../services/apiService';

const LoginPage: React.FC = () => {
    const navigate = useNavigate();
    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage('');
        setIsLoading(true);
        
        try {
            const data = await login(identifier, password);
            
            // Map uppercase roles from API to lowercase used in routes/protected routes
            const apiRole = data.admin.role; // MARKETING | PR
            const normalizedRole = apiRole.toLowerCase();
            
            // Store token and role
            localStorage.setItem('neo_admin_token', data.token);
            localStorage.setItem('neo_admin_role', normalizedRole);
            
            // Navigate based on role
            if (normalizedRole === 'marketing') {
                navigate('/admin/marketing');
            } else if (normalizedRole === 'pr') {
                navigate('/admin/pr');
            } else {
                setErrorMessage('Unauthorized role.');
            }
        } catch (error: any) {
            console.error('Login error:', error);
            setErrorMessage(error.message || 'Username/Email atau password yang Anda masukkan salah.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="login-page-container">
            {/* Left Panel - Visual Branding */}
            <div className="login-left-panel">
                <div className="login-left-bg" style={{ backgroundImage: `url(${bitmapImg})` }} />
                <div className="login-left-overlay" />
                <div className="login-left-content">
                    <img src={logoNeo} alt="Neo Telemetri Logo" className="login-logo" />
                    <h1 className="login-welcome-text">Selamat Datang, Admin Neo!</h1>
                </div>
            </div>

            {/* Right Panel - Form */}
            <div className="login-right-panel">
                <div className="login-form-container">
                    <h2 className="login-heading">Login</h2>
                    
                    <form onSubmit={handleLogin} className="login-form">
                        <div className="login-input-group">
                            <label htmlFor="identifier">Username or Email Address</label>
                            <input 
                                type="text" 
                                id="identifier" 
                                placeholder="admin@neotelemetri.com" 
                                value={identifier}
                                onChange={(e) => setIdentifier(e.target.value)}
                                required
                            />
                        </div>

                        <div className="login-input-group">
                            <label htmlFor="password">Password</label>
                            <div className="password-input-wrapper">
                                <input 
                                    type={showPassword ? 'text' : 'password'} 
                                    id="password" 
                                    placeholder="Input your password" 
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <button 
                                    type="button" 
                                    className="password-toggle-btn"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label="Toggle password visibility"
                                >
                                    {showPassword ? (
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="eye-icon">
                                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                                            <line x1="1" y1="1" x2="23" y2="23"></line>
                                        </svg>
                                    ) : (
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="eye-icon">
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                            <circle cx="12" cy="12" r="3"></circle>
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>

                        {errorMessage && (
                            <div className="login-error-message">
                                {errorMessage}
                            </div>
                        )}

                        <button type="submit" className="login-submit-btn" disabled={isLoading}>
                            {isLoading ? 'Logging in...' : 'Login'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;

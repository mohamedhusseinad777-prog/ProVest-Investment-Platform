import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash, FaGoogle } from 'react-icons/fa';
import './Register.css';

const Register = () => {
    const navigate = useNavigate();
    const [role, setRole] = useState('Guest');
    const [showPassword, setShowPassword] = useState(false);
    const [password, setPassword] = useState('');

    const requirements = [
        { label: "At least 12 characters long", met: password.length >= 12 },
        { label: "Contains a lowercase letter", met: /[a-z]/.test(password) },
        { label: "Contains an uppercase letter", met: /[A-Z]/.test(password) },
        { label: "Contains a number", met: /[0-9]/.test(password) },
        { label: "Contains a special character (!@#$%^*)", met: /[^A-Za-z0-9]/.test(password) },
    ];

    return (
        <div className="centered-page-wrapper">
            <div className="centered-register-card">
                {/* الجزء العلوي: التنقل */}
                <div className="card-header">
                    <button className="back-to-landing" onClick={() => navigate('/')}>
                        &lt; Back To Landing Page
                    </button>
                    <div className="auth-switcher">
                        <button className="switch-btn" onClick={() => navigate('/login')}>Sign In</button>
                        <button className="switch-btn active">Create Account</button>
                    </div>
                </div>

                {/* شريط التقدم */}
                <div className="progress-stepper">
                    <div className="step-fill active"></div>
                    <div className="step-fill"></div>
                </div>

                {/* العنوان */}
                <div className="welcome-heading">
                    <h2><span>+</span> Create Your Account</h2>
                    <p>Select your role</p>
                </div>

                {/* اختيار النوع - Roles */}
                <div className="roles-container">
                    {[
                        { id: 'Guest', icon: '👤', desc: 'Just exploring the platform.' },
                        { id: 'Investor', icon: '', desc: 'Looking to invest in businesses.' },
                        { id: 'Business Owner', icon: '🏢', desc: 'Looking to grow your business.' }
                    ].map((item) => (
                        <div 
                            key={item.id} 
                            className={`role-option ${role === item.id ? 'selected' : ''}`}
                            onClick={() => setRole(item.id)}
                        >
                            <div className="select-indicator">{role === item.id && '✓'}</div>
                            <span className="role-emoji">{item.icon}</span>
                            <span className="role-name">{item.id}</span>
                            <p className="role-desc">{item.desc}</p>
                        </div>
                    ))}
                </div>

                {/* نموذج البيانات */}
                <form className="registration-form" onSubmit={(e) => e.preventDefault()}>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" placeholder="example@domain.com" required />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <div className="password-input-box">
                            <input 
                                type={showPassword ? "text" : "password"} 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                            />
                            <button type="button" onClick={() => setShowPassword(!showPassword)}>
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </button>
                        </div>
                    </div>

                    {/* شروط الباسورد - تظهر بشكل شبكي أنيق */}
                    <ul className="password-rules-grid">
                        {requirements.map((req, i) => (
                            <li key={i} className={req.met ? 'rule-met' : 'rule-unmet'}>
                                {req.met ? '✓' : '×'} {req.label}
                            </li>
                        ))}
                    </ul>

                    <div className="form-buttons">
                        <button type="submit" className="btn-create">Create Account</button>
                        <button type="button" className="btn-back" onClick={() => navigate(-1)}>Back</button>
                    </div>

                    <div className="form-divider">
                        <span>Or continue with</span>
                    </div>

                    <button type="button" className="btn-google-auth">
                        <FaGoogle /> Google
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Register;
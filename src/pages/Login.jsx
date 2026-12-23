import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ChevronRight, MessageCircle, Facebook, Apple } from 'lucide-react';
import AuthLayout from '../components/AuthLayout.jsx';

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [message, setMessage] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return setMessage('Please enter your email and password.');
    const normalizedEmail = email.trim().toLowerCase();
    if (normalizedEmail === 'admin@example.com') {
      localStorage.setItem('car-rent-user', JSON.stringify({ email: normalizedEmail, role: 'admin' }));
      navigate('/admin');
    } else {
      localStorage.setItem('car-rent-user', JSON.stringify({ email: normalizedEmail, role: 'customer' }));
      navigate('/customer');
    }
  }

  return (
    <AuthLayout>
      <div className="logo-text">Logo</div>
      <h2>Log in to Your Account</h2>
      <p className="subtitle">Welcome back! Choose your preferred sign-in method.</p>
      <p className="demo-hint">Demo admin email: <strong>admin@example.com</strong>. Any other email opens the customer website.</p>
      <form onSubmit={handleSubmit} className="auth-form">
        <label htmlFor="login-email">Email</label>
        <input id="login-email" type="email" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} />
        <label htmlFor="login-password">Password</label>
        <div className="password-field">
          <input id="login-password" type={showPassword ? 'text' : 'password'} placeholder="Enter your Password" value={password} onChange={e => setPassword(e.target.value)} />
          <button className="icon-button" type="button" aria-label="Toggle password visibility" onClick={() => setShowPassword(v => !v)}>{showPassword ? <EyeOff size={19}/> : <Eye size={19}/>}</button>
        </div>
        <div className="form-options">
          <label className="remember"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} /> Remember me for 30 days</label>
          <button type="button" className="text-link" onClick={() => setMessage('Password reset: please contact the site administrator.')}>Forgot password? <ChevronRight size={16}/></button>
        </div>
        <button className="primary-button" type="submit">Sign In</button>
        {message && <p className="form-message" role="status">{message}</p>}
      </form>
      <div className="or-divider"><span>or</span></div>
      <div className="socials" aria-label="Other sign-in methods">
        <button className="social n" aria-label="N sign in" type="button">N</button>
        <button className="social chat" aria-label="Chat sign in" type="button"><MessageCircle size={19} fill="currentColor"/></button>
        <button className="social google" aria-label="Google sign in" type="button">G</button>
        <button className="social facebook" aria-label="Facebook sign in" type="button"><Facebook size={22} fill="white"/></button>
        <button className="social apple" aria-label="Apple sign in" type="button"><Apple size={23} fill="white"/></button>
      </div>
      <p className="switch-page">New here? Create an account 👉 <Link to="/signup">Sign up</Link></p>
    </AuthLayout>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import AuthLayout from '../components/AuthLayout.jsx';

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [message, setMessage] = useState('');
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });

  function handleSubmit(e) {
    e.preventDefault();
    if (Object.values(form).some(value => !value.trim())) return setMessage('Please complete all fields.');
    if (form.password.length < 6) return setMessage('Password must be at least 6 characters.');
    if (form.password !== form.confirm) return setMessage('Passwords do not match.');
    setMessage('Your account form is ready. Connect an authentication service to create the account.');
  }

  return (
    <AuthLayout imageOnRight>
      <div className="logo-text">Logo</div>
      <h2>Create Your Account</h2>
      <p className="subtitle">Welcome! Enter your details to get started.</p>
      <form onSubmit={handleSubmit} className="auth-form signup-form">
        <label htmlFor="full-name">Full Name</label>
        <input id="full-name" name="name" placeholder="Enter your full name" value={form.name} onChange={update}/>
        <label htmlFor="signup-email">Email</label>
        <input id="signup-email" name="email" type="email" placeholder="Enter your email" value={form.email} onChange={update}/>
        <label htmlFor="signup-password">Password</label>
        <div className="password-field">
          <input id="signup-password" name="password" type={showPassword ? 'text' : 'password'} placeholder="Create a password" value={form.password} onChange={update}/>
          <button className="icon-button" type="button" aria-label="Toggle password visibility" onClick={() => setShowPassword(v => !v)}>{showPassword ? <EyeOff size={19}/> : <Eye size={19}/>}</button>
        </div>
        <label htmlFor="confirm-password">Confirm Password</label>
        <input id="confirm-password" name="confirm" type="password" placeholder="Re-enter your password" value={form.confirm} onChange={update}/>
        <button className="primary-button signup-submit" type="submit">Create Account</button>
        {message && <p className="form-message" role="status">{message}</p>}
      </form>
      <p className="switch-page signup-switch">Already have an account? <Link to="/">Log in</Link></p>
    </AuthLayout>
  );
}

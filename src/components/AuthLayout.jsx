import { Building2 } from 'lucide-react';

export default function AuthLayout({ children, imageOnRight = false }) {
  return (
    <main className={`auth-shell ${imageOnRight ? 'image-right' : ''}`}>
      <section className="welcome-panel">
        <div className="welcome-content">
          <div className="brand-mark"><Building2 size={22} /> <span>TOGETHER</span></div>
          <div>
            <h1>Let's make every day<br />meaningful together.</h1>
            <p>Building meaningful experiences together.</p>
          </div>
          <div className="cityline" aria-hidden="true">
            {Array.from({ length: 13 }, (_, i) => <span key={i} style={{'--i': i}} />)}
          </div>
        </div>
      </section>
      <section className="form-panel"><div className="form-wrap">{children}</div></section>
    </main>
  );
}

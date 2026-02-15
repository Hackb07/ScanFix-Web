import Hero from './components/Hero';
import Features from './components/Features';
import TechStack from './components/TechStack';
import RequestForm from './components/RequestForm';

function App() {
    return (
        <div className="app-wrapper">
            <nav className="navbar">
                <div className="container nav-content">
                    <div className="logo">ScanFix</div>
                    <div className="nav-links">
                        <a href="#features">Features</a>
                        <a href="#tech">Tech Stack</a>
                        <a href="#request-form" className="btn-primary-sm">Get Access</a>
                    </div>
                </div>
            </nav>
            <main>
                <Hero />
                <div id="features">
                    <Features />
                </div>
                <div id="tech">
                    <TechStack />
                </div>
                <RequestForm />
            </main>
            <footer>
                <div className="container footer-content">
                    <p>&copy; 2026 ScanFix. All rights reserved.</p>
                </div>
            </footer>

            <style>{`
        .navbar {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 1000;
            background: rgba(11, 14, 17, 0.8);
            backdrop-filter: blur(12px);
            border-bottom: 1px solid rgba(255,255,255,0.05);
            padding: 1rem 0;
        }
        .nav-content {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .logo {
            font-size: 1.5rem;
            font-weight: 800;
            letter-spacing: -0.05em;
            color: var(--color-primary-mint);
        }
        .nav-links {
            display: flex;
            gap: 2rem;
            align-items: center;
        }
        .nav-links a {
            color: var(--color-text-muted);
            text-decoration: none;
            font-size: 0.95rem;
            transition: color 0.2s;
        }
        .nav-links a:hover {
            color: var(--color-text-main);
        }
        .btn-primary-sm {
            background: var(--color-primary-mint);
            color: #000 !important;
            padding: 0.5rem 1rem;
            border-radius: 6px;
            font-weight: 600;
            transition: transform 0.2s;
        }
        .btn-primary-sm:hover {
            transform: translateY(-1px);
        }
        footer {
            padding: 2rem 0;
            text-align: center;
            color: var(--color-text-muted);
            border-top: 1px solid var(--color-border);
            font-size: 0.875rem;
            margin-top: auto;
        }
        @media (max-width: 768px) {
            .nav-links {
                display: none;
            }
        }
      `}</style>
        </div>
    )
}

export default App;

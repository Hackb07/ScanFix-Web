import { motion } from 'framer-motion';
import { Camera, Zap, Scan } from 'lucide-react';

const Hero = () => {
    return (
        <section className="hero-section">
            <div className="container hero-container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="hero-content"
                >
                    <div className="badge">
                        <Zap size={16} className="text-mint" />
                        <span>Powered by TensorFlow Lite</span>
                    </div>
                    <h1>
                        Professional Grade <br />
                        <span className="text-mint">Object Detection</span>
                    </h1>
                    <p className="hero-subtitle">
                        ScanFix brings powerful edge AI capabilities directly to your mobile device.
                        Instant identification and inspection without internet.
                    </p>
                    <div className="hero-actions">
                        <button className="btn-primary" onClick={() => document.getElementById('request-form').scrollIntoView({ behavior: 'smooth' })}>
                            Request Access
                        </button>
                        <button className="btn-secondary">
                            View Tech Stack
                        </button>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="hero-visual"
                >
                    {/* Abstract Phone UI Representation */}
                    <div className="phone-mockup">
                        <div className="phone-screen">
                            <div className="scan-overlay">
                                <motion.div
                                    animate={{ y: [0, 200, 0] }}
                                    transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                                    className="scan-line"
                                />
                                <div className="detected-box" style={{ top: '40%', left: '30%' }}>
                                    <span>Defect: 98%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            <style jsx>{`
                .hero-section {
                    padding: 8rem 0 6rem;
                    background: linear-gradient(180deg, var(--color-bg) 0%, var(--color-surface) 100%);
                    overflow: hidden;
                    position: relative;
                }
                .hero-container {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 4rem;
                    align-items: center;
                }
                .hero-content {
                    max-width: 600px;
                }
                .badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.5rem;
                    padding: 0.5rem 1rem;
                    background: rgba(0, 210, 106, 0.1);
                    border: 1px solid rgba(0, 210, 106, 0.2);
                    border-radius: 100px;
                    color: var(--color-primary-mint);
                    font-size: 0.875rem;
                    font-weight: 500;
                    margin-bottom: 2rem;
                }
                h1 {
                    font-size: 4rem;
                    line-height: 1.1;
                    font-weight: 800;
                    margin: 0 0 1.5rem;
                    letter-spacing: -0.02em;
                }
                .hero-subtitle {
                    font-size: 1.25rem;
                    color: var(--color-text-muted);
                    margin-bottom: 2.5rem;
                    line-height: 1.6;
                }
                .hero-actions {
                    display: flex;
                    gap: 1rem;
                }
                .btn-secondary {
                    background: transparent;
                    border: 1px solid var(--color-border);
                    color: var(--color-text-main);
                    padding: 0.75rem 1.5rem;
                    border-radius: 8px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.2s;
                }
                .btn-secondary:hover {
                    border-color: var(--color-text-main);
                    background: rgba(255,255,255,0.05);
                }
                
                /* Phone Mockup */
                .phone-mockup {
                    width: 300px;
                    height: 600px;
                    background: #000;
                    border-radius: 40px;
                    padding: 12px;
                    border: 8px solid #333;
                    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
                    margin: 0 auto;
                    position: relative;
                }
                .phone-screen {
                    width: 100%;
                    height: 100%;
                    background: #1a1a1a;
                    border-radius: 32px;
                    overflow: hidden;
                    position: relative;
                    background-image: linear-gradient(45deg, #1a1a1a 25%, #222 25%, #222 50%, #1a1a1a 50%, #1a1a1a 75%, #222 75%, #222 100%);
                    background-size: 20px 20px;
                }
                .scan-overlay {
                    position: absolute;
                    inset: 0;
                    background: rgba(0, 210, 106, 0.05);
                }
                .scan-line {
                    height: 2px;
                    background: var(--color-primary-mint);
                    box-shadow: 0 0 10px var(--color-primary-mint);
                    width: 100%;
                    position: absolute;
                }
                .detected-box {
                    position: absolute;
                    padding: 4px 8px;
                    border: 2px solid var(--color-primary-mint);
                    background: rgba(0, 210, 106, 0.2);
                    border-radius: 4px;
                    color: #fff;
                    font-size: 12px;
                    font-weight: bold;
                }

                @media (max-width: 768px) {
                    .hero-container {
                        grid-template-columns: 1fr;
                        text-align: center;
                    }
                    .hero-actions {
                        justify-content: center;
                    }
                    .d-none-mobile {
                        display: none;
                    }
                    h1 {
                        font-size: 2.5rem;
                    }
                }
            `}</style>
        </section>
    );
};

export default Hero;

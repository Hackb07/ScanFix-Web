import { motion } from 'framer-motion';
import { Scan, Cpu, BarChart, Activity, Moon, Settings } from 'lucide-react';

const features = [
    { icon: Scan, title: 'Real-Time Detection', desc: 'Identify multiple objects instantly using the device camera.' },
    { icon: Cpu, title: 'On-Device Inference', desc: 'Powered by TensorFlow Lite for fast, offline performance.' },
    { icon: BarChart, title: 'Smart Dashboard', desc: 'Visualize detection metrics, including total counts and confidence.' },
    { icon: Activity, title: 'Dynamic Charts', desc: 'Real-time confidence trend analysis using interactive charts.' },
    { icon: Moon, title: 'Dark Mode UI', desc: 'Sleek "Dark Mint" aesthetic optimized for low-light environments.' },
    { icon: Settings, title: 'Customizable Settings', desc: 'Adjust detection confidence thresholds on the fly.' },
];

const Features = () => {
    return (
        <section className="features-section">
            <div className="container">
                <div className="section-header">
                    <h2>Powerful Features</h2>
                    <p>Designed for industrial and professional use cases.</p>
                </div>
                <div className="features-grid">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -5 }}
                            className="feature-card"
                        >
                            <div className="icon-wrapper">
                                <feature.icon size={24} color="var(--color-primary-mint)" />
                            </div>
                            <h3>{feature.title}</h3>
                            <p>{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
            <style>{`
                .features-section {
                    padding: 6rem 0;
                    background-color: var(--color-bg);
                }
                .section-header {
                    text-align: center;
                    margin-bottom: 4rem;
                }
                .section-header h2 {
                    font-size: 2.5rem;
                    margin-bottom: 1rem;
                }
                .section-header p {
                    color: var(--color-text-muted);
                    font-size: 1.125rem;
                }
                .features-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 2rem;
                }
                .feature-card {
                    background: var(--color-surface);
                    padding: 2rem;
                    border-radius: 1rem;
                    border: 1px solid var(--color-border);
                    transition: border-color 0.2s;
                }
                .feature-card:hover {
                    border-color: var(--color-primary-mint);
                }
                .icon-wrapper {
                    background: rgba(0, 210, 106, 0.1);
                    width: 48px;
                    height: 48px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 12px;
                    margin-bottom: 1.5rem;
                }
                .feature-card h3 {
                    font-size: 1.25rem;
                    margin-bottom: 0.75rem;
                }
                .feature-card p {
                    color: var(--color-text-muted);
                    line-height: 1.6;
                    font-size: 0.95rem;
                }
            `}</style>
        </section>
    );
};

export default Features;

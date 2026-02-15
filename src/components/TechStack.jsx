import { Code2, Smartphone, Cpu, Box, Layout, BarChart2 } from 'lucide-react';

const techItems = [
    { name: 'Kotlin', icon: Code2, desc: 'Native Android Development' },
    { name: 'TensorFlow Lite', icon: Cpu, desc: 'On-Device Machine Learning' },
    { name: 'CameraX', icon: Smartphone, desc: 'High-Performance Camera' },
    { name: 'Jetpack Navigation', icon: Layout, desc: 'Seamless User Flow' },
    { name: 'MPAndroidChart', icon: BarChart2, desc: 'Real-Time Visualization' },
    { name: 'MVVM Architecture', icon: Box, desc: 'Clean Code Structure' },
];

const TechStack = () => {
    return (
        <section className="tech-section">
            <div className="container">
                <div className="tech-header">
                    <h2>Built with Modern Tech</h2>
                </div>
                <div className="tech-grid">
                    {techItems.map((item, idx) => (
                        <div key={idx} className="tech-item">
                            <item.icon size={32} className="tech-icon" />
                            <h4>{item.name}</h4>
                            <span>{item.desc}</span>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                .tech-section {
                    padding: 4rem 0;
                    border-top: 1px solid var(--color-border);
                    background: var(--color-bg);
                }
                .tech-header {
                    text-align: center;
                    margin-bottom: 3rem;
                }
                .tech-header h2 {
                    font-size: 2rem;
                    opacity: 0.8;
                }
                .tech-grid {
                    display: flex;
                    justify-content: center;
                    flex-wrap: wrap;
                    gap: 3rem;
                }
                .tech-item {
                    text-align: center;
                    width: 160px;
                }
                .tech-icon {
                    color: var(--color-text-muted);
                    margin-bottom: 1rem;
                    transition: color 0.2s;
                }
                .tech-item:hover .tech-icon {
                    color: var(--color-primary-mint);
                }
                .tech-item h4 {
                    margin: 0 0 0.5rem;
                    font-size: 1.1rem;
                }
                .tech-item span {
                    font-size: 0.85rem;
                    color: var(--color-text-muted);
                    display: block;
                    line-height: 1.4;
                }
            `}</style>
        </section>
    );
};

export default TechStack;

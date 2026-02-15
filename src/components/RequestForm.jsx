import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const RequestForm = () => {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setSubmitted(true);
        }, 1500);
    };

    return (
        <section className="request-section" id="request-form">
            <div className="container form-container">
                <div className="form-content">
                    <h2>Get Started with ScanFix</h2>
                    <p>Request early access to the beta version. Ideal for industrial inspection, research, and educational use.</p>
                </div>
                <div className="form-card">
                    <AnimatePresence mode="wait">
                        {submitted ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="success-message"
                            >
                                <div className="success-icon">✓</div>
                                <h3>Request Received!</h3>
                                <p>We'll be in touch shortly with download instructions.</p>
                                <button className="btn-secondary" onClick={() => setSubmitted(false)}>Send Another Request</button>
                            </motion.div>
                        ) : (
                            <motion.form
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onSubmit={handleSubmit}
                                className="scanfix-form"
                            >
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input type="text" required placeholder="John Doe" />
                                </div>
                                <div className="form-group">
                                    <label>Email Address</label>
                                    <input type="email" required placeholder="john@example.com" />
                                </div>
                                <div className="form-group">
                                    <label>Organization / Company</label>
                                    <input type="text" placeholder="Acme Corp" />
                                </div>
                                <div className="form-group">
                                    <label>Intended Use Case</label>
                                    <textarea rows="4" placeholder="Describe how you plan to use ScanFix..."></textarea>
                                </div>
                                <button type="submit" className="btn-primary w-full" disabled={loading}>
                                    {loading ? 'Submitting...' : 'Request Access'}
                                </button>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            <style>{`
                .request-section {
                    padding: 6rem 0;
                    background: var(--color-surface);
                    border-top: 1px solid var(--color-border);
                }
                .form-container {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 4rem;
                    align-items: center;
                }
                .form-content h2 {
                    font-size: 3rem;
                    margin-bottom: 1.5rem;
                }
                .form-content p {
                    font-size: 1.25rem;
                    color: var(--color-text-muted);
                    max-width: 400px;
                }
                .form-card {
                    background: var(--color-bg);
                    padding: 2.5rem;
                    border-radius: 1.5rem;
                    border: 1px solid var(--color-border);
                    box-shadow: 0 20px 40px -10px rgba(0,0,0,0.5);
                }
                .form-group {
                    margin-bottom: 1.5rem;
                }
                .form-group label {
                    display: block;
                    margin-bottom: 0.5rem;
                    font-size: 0.875rem;
                    font-weight: 500;
                    color: var(--color-text-muted);
                }
                .form-group input,
                .form-group textarea {
                    width: 100%;
                    padding: 0.75rem 1rem; /* Fixed padding */
                    background: var(--color-surface);
                    border: 1px solid var(--color-border);
                    border-radius: 0.5rem;
                    color: var(--color-text-main);
                    font-family: inherit;
                    transition: border-color 0.2s;
                    box-sizing: border-box; /* Ensure padding doesn't affect width */
                }
                .form-group input:focus,
                .form-group textarea:focus {
                    outline: none;
                    border-color: var(--color-primary-mint);
                }
                .w-full {
                    width: 100%;
                }
                .success-message {
                    text-align: center;
                    padding: 2rem 0;
                }
                .success-icon {
                    width: 64px;
                    height: 64px;
                    background: var(--color-primary-mint);
                    color: #000;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 32px;
                    margin: 0 auto 1.5rem;
                }
                @media (max-width: 768px) {
                    .form-container {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </section>
    );
};

export default RequestForm;

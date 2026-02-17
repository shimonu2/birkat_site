
import React, { useState, useRef } from 'react';
import { X } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import PageWrapper from '../components/PageWrapper';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState('idle'); // idle, submitting, success, error
    const [isKosherModalOpen, setIsKosherModalOpen] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setStatus('success');
                setFormData({ name: '', phone: '', email: '', message: '' });
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            setStatus('error');
        }
    };

    const contactRef = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline();

        tl.from('h1', { opacity: 0, y: -30, duration: 0.8, ease: 'power3.out' })
            .from('.contact-info', { opacity: 0, x: -30, duration: 0.8, ease: 'power3.out' }, '-=0.6')
            .from('.contact-form-container', { opacity: 0, x: 30, duration: 0.8, ease: 'power3.out' }, '-=0.8')
            .from('.map-container', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' }, '-=0.6');

    }, { scope: contactRef });

    return (
        <PageWrapper>
            <div ref={contactRef} className="contact-page container" style={{ padding: 'var(--spacing-xl) 0' }}>
                <h1 className="text-center" style={{ marginBottom: 'var(--spacing-xl)', color: 'var(--color-primary)' }}>צור קשר</h1>

                <div className="contact-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: 'var(--spacing-xl)',
                    alignItems: 'start'
                }}>
                    {/* Contact Info */}
                    <div className="contact-info" style={{ backgroundColor: 'white', padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-lg)', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--spacing-md)', color: 'var(--color-secondary)' }}>פרטים ליצירת קשר</h2>

                        <div style={{ marginBottom: 'var(--spacing-md)' }}>
                            <strong>כתובת:</strong>
                            <p>דב גור 12, אשדוד, 77534</p>
                        </div>

                        <div style={{ marginBottom: 'var(--spacing-md)' }}>
                            <strong>טלפון:</strong>
                            <p>
                                <a href="tel:0506004655">050-6004655</a> / <a href="tel:0555531301">055-5531301</a>
                            </p>
                        </div>

                        <div style={{ marginBottom: 'var(--spacing-md)' }}>
                            <strong>אימייל:</strong>
                            <p><a href="mailto:orders.birkat.hayam@gmail.com">orders.birkat.hayam@gmail.com</a></p>
                        </div>

                        <div style={{ marginBottom: 'var(--spacing-md)' }}>
                            <strong>שעות פעילות:</strong>
                            <ul style={{ listStyle: 'none', padding: 0, marginTop: '5px' }}>
                                <li>ראשון: 10:00 - 17:00</li>
                                <li>שני: 08:00 - 18:00</li>
                                <li>שלישי: 08:00 - 19:00</li>
                                <li>רביעי: 08:00 - 20:00</li>
                                <li>חמישי: 08:00 - 20:00</li>
                                <li>שישי: 07:30 - 13:30</li>
                                <li>שבת: סגור</li>
                            </ul>
                        </div>

                        <div style={{ marginBottom: 'var(--spacing-md)' }}>
                            <strong>כשרות:</strong>
                            <p style={{ marginBottom: '5px' }}>כשרות מהודרת הרב שניאר זלמן רווח</p>
                            <div
                                onClick={() => setIsKosherModalOpen(true)}
                                style={{
                                    cursor: 'pointer',
                                    display: 'inline-block',
                                    border: '1px solid var(--color-border)',
                                    borderRadius: 'var(--radius-md)',
                                    padding: '5px',
                                    transition: 'transform 0.2s'
                                }}
                                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                            >
                                <img
                                    src="/images/kosher2.png"
                                    alt="כשרות"
                                    style={{ height: '60px', objectFit: 'contain' }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="contact-form-container" style={{ backgroundColor: 'white', padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-lg)', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--spacing-md)', color: 'var(--color-secondary)' }}>שלח לנו הודעה</h2>

                        {status === 'success' ? (
                            <div style={{ padding: '20px', backgroundColor: '#d4edda', color: '#155724', borderRadius: 'var(--radius-md)' }}>
                                תודה רבה! ההודעה נשלחה בהצלחה. נחזור אליך בהקדם.
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                                <div>
                                    <label htmlFor="name" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>שם מלא *</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        style={{ width: '100%', padding: '10px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}
                                    />
                                </div>

                                <div>
                                    <label htmlFor="phone" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>טלפון *</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        style={{ width: '100%', padding: '10px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>אימייל</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        style={{ width: '100%', padding: '10px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>הודעה *</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        required
                                        rows="4"
                                        value={formData.message}
                                        onChange={handleChange}
                                        style={{ width: '100%', padding: '10px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', resize: 'vertical' }}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={status === 'submitting'}
                                    className="btn btn-primary"
                                    style={{ marginTop: '10px' }}
                                >
                                    {status === 'submitting' ? 'שולח...' : 'שליחה'}
                                </button>

                                {status === 'error' && (
                                    <div style={{ marginTop: '10px', color: 'red' }}>
                                        אירעה שגיאה בשליחת ההודעה. אנא נסה שנית או צור קשר טלפונית.
                                    </div>
                                )}
                            </form>
                        )}
                    </div>
                </div>

                {/* Map */}
                <div className="map-container" style={{ marginTop: 'var(--spacing-xl)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', height: '400px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', position: 'relative' }}>
                    <iframe
                        title="Birkat Hayam Location"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d833.2295667773324!2d34.6533896020549!3d31.792936736175474!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1502a3117547e4ef%3A0xce5d20776550b63d!2z15HXqNeb16og15TXmdedINeX16DXldeqINeT15LXmdedINeQ16nXk9eV15M!5e0!3m2!1sen!2sil!4v1771269146280!5m2!1sen!2sil"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>


                </div>
            </div>


            {/* Kosher Certificate Modal */}
            {
                isKosherModalOpen && (
                    <div
                        className="kosher-modal-overlay"
                        onClick={() => setIsKosherModalOpen(false)}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            width: '100vw',
                            height: '100vh',
                            backgroundColor: 'rgba(0, 0, 0, 0.7)',
                            zIndex: 1000,
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            padding: '20px'
                        }}
                    >
                        <div
                            className="kosher-modal-content"
                            onClick={(e) => e.stopPropagation()}
                            style={{
                                position: 'relative',
                                backgroundColor: 'white',
                                padding: '10px',
                                borderRadius: 'var(--radius-lg)',
                                maxWidth: '90%',
                                maxHeight: '90vh',
                                overflow: 'auto',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
                            }}
                        >
                            <button
                                onClick={() => setIsKosherModalOpen(false)}
                                style={{
                                    position: 'absolute',
                                    top: '10px',
                                    right: '10px',
                                    background: 'white',
                                    border: 'none',
                                    borderRadius: '50%',
                                    padding: '5px',
                                    cursor: 'pointer',
                                    boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
                                    zIndex: 10
                                }}
                            >
                                <X size={24} color="#333" />
                            </button>
                            <img
                                src="/images/kosher3.jpeg"
                                alt="תעודת כשרות"
                                style={{
                                    maxWidth: '100%',
                                    maxHeight: '80vh',
                                    display: 'block',
                                    borderRadius: 'var(--radius-md)'
                                }}
                            />
                        </div>
                    </div>
                )
            }
        </PageWrapper >
    );
};

export default Contact;

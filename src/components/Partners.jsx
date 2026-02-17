import React from 'react';

const partners = [
    { name: 'Partner 1', logo: '/images/partners/LOGO-2.png' },
    { name: 'Partner 2', logo: '/images/partners/LOLA-LOGO.png' },
    { name: 'Partner 3', logo: '/images/partners/WhatsApp-Image-2023-10-29-at-15.13.59-282x300.jpeg' },
    { name: 'Partner 4', logo: '/images/partners/WhatsApp-Image-2023-10-29-at-15.14.00-1.jpeg' },
    { name: 'Partner 5', logo: '/images/partners/WhatsApp-Image-2023-10-29-at-15.14.00-300x300.jpeg' },
    { name: 'Partner 6', logo: '/images/partners/WhatsApp-Image-2023-10-29-at-15.14.01-300x196.jpeg' },
    { name: 'Partner 7', logo: '/images/partners/WhatsApp-Image-2023-10-29-at-15.22.41-300x170.jpeg' },
    { name: 'Partner 8', logo: '/images/partners/fish-logo.png' },
    { name: 'Partner 9', logo: '/images/partners/לוגו-אוטוקו-300x298.jpeg' },
    { name: 'Partner 10', logo: '/images/partners/לוגו-אשדוד-300x135.png' },
    { name: 'Partner 11', logo: '/images/partners/לוגו-הירושלמי-300x300.jpeg' },
    { name: 'Partner 12', logo: '/images/partners/לוגו-הפריקסה-300x300.png' },
    { name: 'Partner 13', logo: '/images/partners/לוגו-טטו-300x300.jpeg' },
    { name: 'Partner 14', logo: '/images/partners/לוגו-נפוליאון-298x300.jpeg' },
    { name: 'Partner 15', logo: '/images/partners/לוגו-סושי-XL-300x300.png' },
    { name: 'Partner 16', logo: '/images/partners/לוגו-סושיאן-300x300.jpeg' },
    { name: 'Partner 17', logo: '/images/partners/רקע-שקוף-סוישמן-300x300.png' },
];

const Partners = () => {
    return (
        <section className="partners-section" style={{ padding: 'var(--spacing-xl) 0', textAlign: 'center', overflow: 'hidden', background: 'white' }}>
            <h2 style={{ marginBottom: 'var(--spacing-lg)', fontSize: '32px', color: 'var(--color-primary)' }}>עסקים שאוהבים לעבוד איתנו</h2>

            <div className="slider">
                <div className="slide-track">
                    {/* Render 4 times for seamless loop on wide screens */}
                    {[...partners, ...partners, ...partners, ...partners].map((partner, index) => (
                        <div key={index} className="slide">
                            <img src={partner.logo} alt={partner.name} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Partners;

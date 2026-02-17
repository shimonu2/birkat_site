import React, { useEffect, useRef, useState } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import PageWrapper from '../components/PageWrapper';
import { fetchArticles } from '../services/api';
import RecipesSection from '../components/RecipesSection';

const galleryImages = [
    '/images/gallery/WhatsApp-Image-2023-11-13-at-17.20.43.jpeg',
    '/images/gallery/WhatsApp-Image-2023-11-13-at-17.20.57.jpeg',
    '/images/gallery/WhatsApp-Image-2023-11-13-at-17.24.25.jpeg',
    '/images/gallery/WhatsApp-Image-2023-11-13-at-17.25.19.jpeg',
    '/images/gallery/WhatsApp-Image-2023-11-13-at-17.26.26-1.jpeg',
    '/images/gallery/WhatsApp-Image-2023-11-13-at-17.26.26.jpeg',
    '/images/gallery/WhatsApp-Image-2023-11-13-at-17.26.27-1.jpeg',
    '/images/gallery/WhatsApp-Image-2023-11-13-at-17.26.27.jpeg',
    '/images/gallery/WhatsApp-Image-2023-11-13-at-17.26.49.jpeg',
    '/images/gallery/WhatsApp-Image-2023-11-13-at-17.29.21.jpeg',
    '/images/gallery/WhatsApp-Image-2024-01-15-at-17.08.05.jpeg',
    '/images/gallery/WhatsApp-Image-2024-01-15-at-17.08.06 (1).jpeg',
    '/images/gallery/WhatsApp-Image-2024-01-15-at-17.08.06-1.jpeg',
    '/images/gallery/WhatsApp-Image-2024-01-15-at-17.08.06.jpeg',
    '/images/gallery/abab50b5687d9e62d34cca38822a610e.jpg',
    '/images/gallery/b4d5d84da9d4f63b4bafb1f56ac6d5d1.jpg'
];

const About = () => {
    const containerRef = useRef(null);
    const sliderRef = useRef(null);
    const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);

    useEffect(() => {
        const onResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    const scrollLeft = () => {
        if (sliderRef.current) {
            sliderRef.current.scrollBy({ left: -320, behavior: 'smooth' });
        }
    };

    const scrollRight = () => {
        if (sliderRef.current) {
            sliderRef.current.scrollBy({ left: 320, behavior: 'smooth' });
        }
    };

    useGSAP(() => {
        const mm = gsap.matchMedia();

        // Desktop Animations
        mm.add("(min-width: 768px)", () => {
            const tl = gsap.timeline();

            // Animate Title
            tl.from('h1', { opacity: 0, y: -30, duration: 0.8, ease: 'power3.out' });

            // Animate Content Sections
            tl.from('.about-content', { opacity: 0, x: -30, duration: 0.8, ease: 'power3.out' }, '-=0.5');
            tl.from('.video-container', { opacity: 0, x: 30, duration: 0.8, ease: 'power3.out' }, '-=0.6');
            tl.from('.articles-section', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' }, '-=0.4');
            tl.from('.gallery-section', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' }, '-=0.4');
        });

    }, { scope: containerRef });

    return (
        <PageWrapper>
            <div ref={containerRef} className="about-page container" style={{ padding: 'var(--spacing-xl) 0' }}>
                <h1 className="text-center" style={{ marginBottom: 'var(--spacing-xl)', color: 'var(--color-primary)' }}>
                    הסיפור שלנו
                </h1>

                <div className="about-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: 'var(--spacing-xl)',
                    alignItems: 'center'
                }}>
                    {/* Text Section */}
                    <div className="about-content">
                        <h2 style={{ fontSize: '24px', marginBottom: 'var(--spacing-md)', color: 'var(--color-primary)' }}>
                            ברכת הים אשדוד
                        </h2>
                        <p style={{ lineHeight: '1.8', fontSize: '18px', marginBottom: 'var(--spacing-md)', color: 'var(--color-text-main)' }}>
                            "בוטיק דגים המספק דגים טריים ואיכותיים יום יום כי אצלנו טריות היא מעל הכל!
                            החנות קיימת כ-27 שנים, מנוהלת על ידי אלפונסו סבן ובניו, אשר ממשיכים את המסורת המשפחתית בתחום הדייג והדגים דורות אחורה.
                        </p>
                        <p style={{ lineHeight: '1.8', fontSize: '18px', marginBottom: 'var(--spacing-md)', color: 'var(--color-text-main)' }}>
                            החנות משרתת נאמנה אלפי לקוחות מאשדוד, הסביבה ומכל הארץ. הסחורה מתקבלת מדי יום טרייה ואיכותית בסטנדרטים הגבוהים ביותר!
                        </p>
                        <p style={{ lineHeight: '1.8', fontSize: '18px', color: 'var(--color-text-main)' }}>
                            אצלנו תמצאו את מבחר הדגים הגדול ביותר תוך הקפדה על טריות, איכות ושירות בסטנדרט הגבוה ביותר."
                        </p>
                    </div>

                    {/* Video Section */}
                    <div className="video-container" style={{
                        borderRadius: 'var(--radius-lg)',
                        overflow: 'hidden',
                        boxShadow: 'var(--shadow-lg)',
                        aspectRatio: '16/9'
                    }}>
                        <iframe
                            width="100%"
                            height="100%"
                            src="https://www.youtube.com/embed/cR0qX_istzs"
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>


                {/* Articles Section */}
                <div className="articles-section" style={{ marginTop: 'var(--spacing-xxl)' }}>
                    <h2 className="text-center" style={{ marginBottom: 'var(--spacing-lg)', color: 'var(--color-primary)' }}>
                        מן התקשורת
                    </h2>
                    <div className="articles-grid" style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: 'var(--spacing-lg)'
                    }}>
                        {/* Article 1 */}
                        <div className="article-card" style={{
                            backgroundColor: 'white',
                            padding: 'var(--spacing-lg)',
                            borderRadius: 'var(--radius-lg)',
                            boxShadow: 'var(--shadow-md)',
                            border: '1px solid var(--color-border)',
                            display: 'flex',
                            flexDirection: 'column',
                            height: '100%'
                        }}>
                            <h3 style={{ marginBottom: 'var(--spacing-md)', color: 'var(--color-secondary)', fontSize: '1.25rem' }}>
                                <a
                                    href="https://ashdodnet.com/%D7%A6%D7%A8%D7%9B%D7%A0%D7%95%D7%AA-%D7%95%D7%A2%D7%A1%D7%A7%D7%99%D7%9D/%D7%91%D7%A8%D7%9B%D7%AA-%D7%94%D7%99%D7%9D-%D7%97%D7%A0%D7%95%D7%AA-%D7%94%D7%93%D7%92%D7%99%D7%9D-%D7%A9%D7%9B%D7%93%D7%90%D7%99-%D7%9C%D7%9B%D7%9D-%D7%9C%D7%94%D7%9B%D7%99%D7%A8-%D7%91%D7%90%D7%A9%D7%93%D7%95%D7%93-442597"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ textDecoration: 'none', color: 'inherit' }}
                                >
                                    ברכת הים חנות הדגים שכדאי לכם להכיר באשדוד
                                </a>
                            </h3>
                            <p style={{ lineHeight: '1.6', color: 'var(--color-text-main)', marginBottom: 'var(--spacing-md)', flex: 1 }}>
                                ברכת הים אשדוד יצאה במבצעים מיוחדים בצל הקורונה לעזור לתושבי אשדוד והסביבה להנות ממגוון דגים טריים במחיר נוח לכל כיס. בחנות יציעו לכם סחורה טרייה ונקייה, שירות הולם ואפילו מתכונים…
                            </p>
                            <a
                                href="https://ashdodnet.com/%D7%A6%D7%A8%D7%9B%D7%A0%D7%95%D7%AA-%D7%95%D7%A2%D7%A1%D7%A7%D7%99%D7%9D/%D7%91%D7%A8%D7%9B%D7%AA-%D7%94%D7%99%D7%9D-%D7%97%D7%A0%D7%95%D7%AA-%D7%94%D7%93%D7%92%D7%99%D7%9D-%D7%A9%D7%9B%D7%93%D7%90%D7%99-%D7%9C%D7%9B%D7%9D-%D7%9C%D7%94%D7%9B%D7%99%D7%A8-%D7%91%D7%90%D7%A9%D7%93%D7%95%D7%93-442597"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    color: 'var(--color-primary)',
                                    fontWeight: 'bold',
                                    fontSize: '0.9rem',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '4px'
                                }}
                            >
                                קרא עוד באשדוד נט
                                <ChevronLeft size={16} />
                            </a>
                        </div>

                        {/* Article 2 */}
                        <div className="article-card" style={{
                            backgroundColor: 'white',
                            padding: 'var(--spacing-lg)',
                            borderRadius: 'var(--radius-lg)',
                            boxShadow: 'var(--shadow-md)',
                            border: '1px solid var(--color-border)',
                            display: 'flex',
                            flexDirection: 'column',
                            height: '100%'
                        }}>
                            <h3 style={{ marginBottom: 'var(--spacing-md)', color: 'var(--color-secondary)', fontSize: '1.25rem' }}>
                                <a
                                    href="https://www.ynet.co.il/articles/0,7340,L-4073789,00.html"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ textDecoration: 'none', color: 'inherit' }}
                                >
                                    הדייג נדהם: תפס טוּנה במשקל שליש טוֹנה
                                </a>
                            </h3>
                            <p style={{ lineHeight: '1.6', color: 'var(--color-text-main)', marginBottom: 'var(--spacing-md)', flex: 1 }}>
                                דייג חובב שדג הלילה מול חופי אשקלון הופתע לראות כי תפס טונה כחולת סנפיר, דג בסכנת הכחדה שמחירו עשוי להגיע ל-40 אלף שקל. "הרגשנו משיכה עצומה, חשבנו שזה לווייתן", סיפר
                            </p>
                            <a
                                href="https://www.ynet.co.il/articles/0,7340,L-4073789,00.html"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    color: 'var(--color-primary)',
                                    fontWeight: 'bold',
                                    fontSize: '0.9rem',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '4px'
                                }}
                            >
                                קרא עוד ב - ynet
                                <ChevronLeft size={16} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Gallery Section */}
                <div className="gallery-section" style={{ marginTop: 'var(--spacing-xxl)', paddingTop: 'var(--spacing-lg)', position: 'relative' }}>
                    <h2 className="text-center" style={{ marginBottom: 'var(--spacing-lg)', color: 'var(--color-secondary)' }}>
                        גלריה
                    </h2>

                    <div className="gallery-container" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                        {!isMobile && (
                            <button
                                onClick={scrollRight}
                                aria-label="Scroll Right"
                                style={{
                                    position: 'absolute',
                                    left: '-20px',
                                    zIndex: 10,
                                    backgroundColor: 'white',
                                    borderRadius: '50%',
                                    width: '40px',
                                    height: '40px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
                                    cursor: 'pointer',
                                    color: 'var(--color-primary)'
                                }}
                            >
                                <ChevronLeft size={24} />
                            </button>
                        )}

                        <div
                            ref={sliderRef}
                            className="gallery-slider"
                            style={{
                                display: isMobile ? 'grid' : 'flex',
                                gridTemplateColumns: isMobile ? '1fr' : 'none',
                                gap: '20px',
                                overflowX: isMobile ? 'visible' : 'auto',
                                padding: '20px 5px',
                                scrollSnapType: isMobile ? 'none' : 'x mandatory',
                                scrollbarWidth: 'none', /* Firefox */
                                msOverflowStyle: 'none', /* IE 10+ */
                                WebkitOverflowScrolling: 'touch',
                                width: '100%',
                                scrollBehavior: 'smooth'
                            }}>
                            <style>
                                {`
                                    .gallery-slider::-webkit-scrollbar { 
                                        display: none; 
                                    }
                                `}
                            </style>
                            {galleryImages.map((src, index) => (
                                <div key={index} className="gallery-item" style={{
                                    flex: isMobile ? 'initial' : '0 0 auto',
                                    width: isMobile ? '100%' : '300px',
                                    maxWidth: isMobile ? '520px' : '300px',
                                    height: '250px',
                                    margin: isMobile ? '0 auto' : '0',
                                    scrollSnapAlign: isMobile ? 'none' : 'start',
                                    borderRadius: 'var(--radius-md)',
                                    overflow: 'hidden',
                                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                                    transition: 'transform 0.3s ease',
                                    backgroundColor: '#f8f9fa',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <img
                                        src={src}
                                        alt={`Gallery image ${index + 1}`}
                                        style={{
                                            maxWidth: '100%',
                                            maxHeight: '100%',
                                            objectFit: 'contain',
                                            transition: 'transform 0.3s ease'
                                        }}
                                        onMouseOver={(e) => {
                                            if (!isMobile) e.target.style.transform = 'scale(1.05)';
                                        }}
                                        onMouseOut={(e) => {
                                            if (!isMobile) e.target.style.transform = 'scale(1)';
                                        }}
                                    />
                                </div>
                            ))}
                        </div>

                        {!isMobile && (
                            <button
                                onClick={scrollLeft}
                                aria-label="Scroll Left"
                                style={{
                                    position: 'absolute',
                                    right: '-20px',
                                    zIndex: 10,
                                    backgroundColor: 'white',
                                    borderRadius: '50%',
                                    width: '40px',
                                    height: '40px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
                                    cursor: 'pointer',
                                    color: 'var(--color-primary)'
                                }}
                            >
                                <ChevronRight size={24} />
                            </button>
                        )}
                    </div>
                </div>

                {/* Recipes Section */}
                <RecipesSection />
            </div>
        </PageWrapper >
    );
};

export default About;

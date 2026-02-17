import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { fetchCategories } from '../services/api';
import Contact from './Contact';
import Partners from '../components/Partners';
import PageWrapper from '../components/PageWrapper';
import { fadeInUp, staggerChildren } from '../utils/animationUtils';

const Home = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 768);

    useEffect(() => {
        const loadCategories = async () => {
            try {
                const data = await fetchCategories();
                setCategories(data);
            } catch (error) {
                console.error('Error loading categories:', error);
            } finally {
                setLoading(false);
            }
        };
        loadCategories();
    }, []);

    useEffect(() => {
        const onResize = () => setIsDesktop(window.innerWidth >= 768);
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    const handleImageError = (e) => {
        e.target.src = 'https://images.unsplash.com/photo-1534943440198-6019a31a90c5?q=80&w=500&auto=format&fit=crop'; // Generic seafood fallback
    };


    const homeRef = useRef(null);

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add("(min-width: 768px)", () => {
            // Hero Text Animation
            const tl = gsap.timeline();
            tl.from('.hero h1', { opacity: 0, y: -50, duration: 1, ease: 'power3.out' })
                .from('.hero p', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' }, '-=0.5')
                .from('.hero a', { opacity: 0, scale: 0.8, duration: 0.5, ease: 'back.out(1.7)' }, '-=0.3');

            // Categories Stagger
            staggerChildren(homeRef.current, '.category-card', 0.1);

            // Sections Fade In
            fadeInUp(homeRef.current.querySelector('.categories h2'));
            fadeInUp(homeRef.current.querySelector('.contact-section'));
        });

    }, { scope: homeRef });

    return (
        <PageWrapper>
            <div ref={homeRef} className="home-page">
                <section className="hero" style={{
                    position: 'relative',
                    backgroundColor: 'var(--color-primary)',
                    color: 'white',
                    padding: '60px 0',
                    textAlign: 'center',
                    minHeight: isDesktop ? '100vh' : '350px',
                    height: isDesktop ? '100vh' : 'auto',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden'
                }}>
                    {/* Video Background */}
                    <video
                        autoPlay
                        muted
                        playsInline
                        loop
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            zIndex: 0,
                            objectFit: isDesktop ? 'contain' : 'cover',
                            backgroundColor: '#000'
                        }}
                    >
                        <source src="/vid1.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>

                    {/* Dark Overlay for Text Readability */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        backgroundColor: 'rgba(10, 25, 47, 0.4)',
                        zIndex: 1
                    }}></div>

                    {/* Content */}
                    <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                        <h1 style={{
                            fontSize: 'clamp(40px, 8vw, 64px)',
                            marginBottom: 'var(--spacing-md)',
                            fontWeight: '900',
                            textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
                        }}>
                            ברכת הים
                        </h1>
                        <p style={{
                            fontSize: 'clamp(18px, 4vw, 28px)',
                            marginBottom: 'var(--spacing-lg)',
                            textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
                            maxWidth: '800px',
                            margin: '0 auto var(--spacing-lg)'
                        }}>
                            בוטיק דגים המספק דגים טריים באיכות הגבוהה ביותר
                        </p>
                        <Link to="/catalog" style={{
                            display: 'inline-block',
                            backgroundColor: 'var(--color-secondary)',
                            color: 'white',
                            padding: '16px 48px',
                            borderRadius: 'var(--radius-full)',
                            fontSize: '22px',
                            fontWeight: 'bold',
                            transition: 'transform 0.2s',
                            border: '2px solid white',
                            textDecoration: 'none'
                        }}>
                            ביצוע הזמנה
                        </Link>
                    </div>
                </section>

                <section className="categories container" style={{ padding: 'var(--spacing-xl) 0' }}>
                    <h2 className="text-center" style={{ marginBottom: 'var(--spacing-lg)', fontSize: '32px' }}>הקטגוריות שלנו</h2>

                    {loading ? (
                        <p className="text-center">טוען קטגוריות...</p>
                    ) : (
                        <div className="categories-grid" style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                            gap: 'var(--spacing-lg)'
                        }}>
                            {categories.map(category => (
                                <Link key={category.id} to="/catalog" className="category-card" style={{
                                    display: 'block',
                                    borderRadius: 'var(--radius-md)',
                                    overflow: 'hidden',
                                    boxShadow: 'var(--shadow-md)',
                                    transition: 'transform 0.2s',
                                    backgroundColor: 'white'
                                }}>
                                    <div className="image-container" style={{ height: '200px', overflow: 'hidden' }}>
                                        <img
                                            src={category.image || 'https://images.unsplash.com/photo-1534943440198-6019a31a90c5?q=80&w=500&auto=format&fit=crop'}
                                            alt={category.name}
                                            onError={handleImageError}
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                    </div>
                                    <div className="content" style={{ padding: 'var(--spacing-md)', textAlign: 'center' }}>
                                        <h3 style={{ fontSize: '20px', fontWeight: 'bold' }}>{category.name}</h3>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </section>

                <Contact />

                <Partners />
            </div>
        </PageWrapper>
    );
};

export default Home;

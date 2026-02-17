import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ChevronDown, ChevronUp } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import recipesData from '../data/recipes.json';
import ShareButton from './ShareButton';

gsap.registerPlugin(ScrollTrigger);

const RecipesSection = () => {
    const sliderRef = useRef(null);
    const [expandedRecipeId, setExpandedRecipeId] = useState(null);
    const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);

    useEffect(() => {
        const onResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    const toggleRecipe = (id) => {
        setExpandedRecipeId(expandedRecipeId === id ? null : id);
    };

    const scrollLeft = () => {
        if (sliderRef.current) {
            sliderRef.current.scrollBy({ left: -300, behavior: 'smooth' });
        }
    };

    const scrollRight = () => {
        if (sliderRef.current) {
            sliderRef.current.scrollBy({ left: 300, behavior: 'smooth' });
        }
    };

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add("(min-width: 768px)", () => {
            gsap.from('.recipe-card', {
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                clearProps: 'all' // Ensure visibility after animation
            });
        });

    }, { scope: sliderRef });

    return (
        <section className="recipes-section" style={{ marginTop: 'var(--spacing-xxl)', padding: 'var(--spacing-lg) 0' }}>
            <h2 className="text-center" style={{
                marginBottom: 'var(--spacing-lg)',
                fontSize: 'clamp(2rem, 3vw, 2.5rem)',
                color: 'var(--color-primary)'
            }}>
                מתכונים מהמטבח שלנו
            </h2>

            <div className="relative" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <button
                    onClick={scrollRight}
                    className="hidden md:block absolute right-0 z-10 p-2 bg-white/80 rounded-full shadow-lg hover:bg-white transition-all"
                    style={{ position: 'absolute', right: '-20px', zIndex: 10, background: 'rgba(255,255,255,0.9)', borderRadius: '50%', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', border: 'none', cursor: 'pointer' }}
                    aria-label="Scroll Right"
                >
                    <ChevronRight size={24} />
                </button>

                <div
                    ref={sliderRef}
                    className="gallery-slider flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar"
                    style={{
                        display: isMobile ? 'grid' : 'flex',
                        gridTemplateColumns: isMobile ? '1fr' : 'none',
                        gap: '1.5rem',
                        overflowX: isMobile ? 'visible' : 'auto',
                        scrollSnapType: isMobile ? 'none' : 'x mandatory',
                        paddingBottom: '2rem',
                        width: '100%',
                        scrollbarWidth: 'none',
                        msOverflowStyle: 'none',
                        alignItems: 'flex-start' // Ensure cards align top even if one expands
                    }}
                >
                    {recipesData.map((recipe) => (
                        <div
                            key={recipe.id}
                            className={`recipe-card snap-center shrink-0 w-[280px] md:w-[320px] bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden border border-gray-100 ${expandedRecipeId === recipe.id ? 'expanded' : ''}`}
                            style={{
                                flexShrink: isMobile ? 1 : 0,
                                width: isMobile ? '100%' : 'min(85vw, 320px)',
                                maxWidth: isMobile ? '520px' : 'none',
                                margin: isMobile ? '0 auto' : '0',
                                scrollSnapAlign: isMobile ? 'none' : 'center',
                                backgroundColor: 'white',
                                borderRadius: '1rem',
                                boxShadow: expandedRecipeId === recipe.id ? '0 10px 25px rgba(0,0,0,0.15)' : '0 4px 6px rgba(0,0,0,0.05)',
                                border: '1px solid var(--color-border)',
                                transition: 'all 0.3s ease',
                                display: 'flex',
                                flexDirection: 'column'
                            }}
                        >
                            <div className="aspect-video overflow-hidden relative" style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
                                <img
                                    src={recipe.imageSrc}
                                    alt={recipe.title}
                                    className="w-full h-full object-cover"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                                <div style={{ position: 'absolute', top: '10px', right: '10px', zIndex: 5 }}>
                                    <ShareButton title={recipe.title} url={`/about`} className="bg-white/80 backdrop-blur-sm rounded-full" />
                                </div>
                            </div>

                            <div className="p-4" style={{ padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                <div
                                    onClick={() => toggleRecipe(recipe.id)}
                                    style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: expandedRecipeId === recipe.id ? '1rem' : '0' }}
                                >
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--color-primary)', margin: 0 }}>{recipe.title}</h3>
                                    {expandedRecipeId === recipe.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                </div>

                                {expandedRecipeId === recipe.id && (
                                    <div className="recipe-details" style={{
                                        marginTop: '1rem',
                                        borderTop: '1px solid var(--color-border-light, #eee)',
                                        paddingTop: '1rem',
                                        animation: 'fadeIn 0.3s ease-in-out'
                                    }}>
                                        <div className="mb-4" style={{ marginBottom: '1rem' }}>
                                            <h4 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '0.5rem', color: 'var(--color-secondary)' }}>מצרכים:</h4>
                                            <ul style={{ listStyle: 'disc', listStylePosition: 'inside', paddingRight: '0.5rem', fontSize: '0.9rem', color: 'var(--color-text-main)' }}>
                                                {recipe.ingredients.map((ing, idx) => (
                                                    <li key={idx} style={{ marginBottom: '0.2rem' }}>{ing}</li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div>
                                            <h4 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '0.5rem', color: 'var(--color-secondary)' }}>הוראות הכנה:</h4>
                                            <ol style={{ listStyle: 'decimal', listStylePosition: 'inside', paddingRight: '0.5rem', fontSize: '0.9rem', color: 'var(--color-text-main)' }}>
                                                {recipe.instructions.map((inst, idx) => (
                                                    <li key={idx} style={{ marginBottom: '0.5rem', lineHeight: '1.4' }}>{inst}</li>
                                                ))}
                                            </ol>
                                        </div>
                                    </div>
                                )}

                                {!expandedRecipeId && (
                                    <button
                                        onClick={() => toggleRecipe(recipe.id)}
                                        className="text-secondary text-sm font-medium mt-2"
                                        style={{
                                            color: 'var(--color-secondary)',
                                            fontSize: '0.9rem',
                                            textDecoration: 'none',
                                            background: 'none',
                                            border: 'none',
                                            padding: 0,
                                            cursor: 'pointer',
                                            alignSelf: 'center',
                                            marginTop: '0.5rem'
                                        }}
                                    >
                                        הצג מתכון מלא
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <button
                    onClick={scrollLeft}
                    className="hidden md:block absolute left-0 z-10 p-2 bg-white/80 rounded-full shadow-lg hover:bg-white transition-all"
                    style={{ position: 'absolute', left: '-20px', zIndex: 10, background: 'rgba(255,255,255,0.9)', borderRadius: '50%', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', border: 'none', cursor: 'pointer' }}
                    aria-label="Scroll Left"
                >
                    <ChevronLeft size={24} />
                </button>
            </div>
        </section>
    );
};

export default RecipesSection;

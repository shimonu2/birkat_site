import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import PageWrapper from '../components/PageWrapper';
import { fetchProductById, fetchCutTypes } from '../services/api';
import { useCart } from '../context/CartContext';
import { ShoppingCart, ArrowRight, Info, Plus, Minus } from 'lucide-react';

const ProductDetail = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [cutTypes, setCutTypes] = useState([]);
    const [selectedCutType, setSelectedCutType] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const productRef = useRef(null);

    useGSAP(() => {
        if (loading || !product) return;

        const tl = gsap.timeline();

        // Image & Info Slide In
        tl.fromTo('.image-section', { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' })
            .fromTo('.info-section', { opacity: 0, x: 50 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6');

    }, { scope: productRef, dependencies: [product, loading] });

    useEffect(() => {
        const loadData = async () => {
            try {
                const [productData, cutTypesData] = await Promise.all([
                    fetchProductById(id),
                    fetchCutTypes()
                ]);
                setProduct(productData);
                setCutTypes(cutTypesData);
            } catch (error) {
                console.error('Failed to load data', error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [id]);

    const handleAddToCart = () => {
        // Validation: Cut type required ONLY for categories 35 and 37
        const isFishCategory = [35, 37].includes(product.category_id);
        if (isFishCategory && !selectedCutType) {
            setError('אנא בחר צורת חיתוך');
            return;
        }

        addToCart({
            ...product,
            selectedCutType: isFishCategory ? selectedCutType : null,
            comment
        }, quantity);
        setError('');
        // Optional: Reset comment after adding? Or keep it? keeping it for now in case they want another.
    };

    if (loading) {
        return (
            <div className="container" style={{ padding: 'var(--spacing-xl) 0', textAlign: 'center' }}>
                <p>טוען מוצר...</p>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="container" style={{ padding: 'var(--spacing-xl) 0', textAlign: 'center' }}>
                <p>המוצר לא נמצא</p>
                <Link to="/catalog" style={{ color: 'var(--color-primary)', textDecoration: 'underline' }}>חזרה לקטלוג</Link>
            </div>
        );
    }



    return (
        <PageWrapper>
            <div ref={productRef} className="product-detail-page container" style={{ padding: 'var(--spacing-xl) 0' }}>
                <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <Link to="/catalog" className="flex items-center gap-sm" style={{ color: 'var(--color-text-secondary)' }}>
                        <ArrowRight size={16} />חזרה לקטלוג
                    </Link>
                </div>

                <div className="product-layout" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: 'var(--spacing-xl)',
                    alignItems: 'start'
                }}>
                    {/* Image Section */}
                    <div className="image-section" style={{
                        border: '1px solid var(--color-border)',
                        borderRadius: 'var(--radius-lg)',
                        overflow: 'hidden',
                        position: 'relative'
                    }}>
                        {product.sale_text && (
                            <div className="sale-badge" style={{
                                position: 'absolute',
                                top: '20px',
                                right: '20px',
                                backgroundColor: 'var(--color-error)',
                                color: 'white',
                                padding: '8px 16px',
                                borderRadius: 'var(--radius-sm)',
                                fontSize: '18px',
                                fontWeight: 'bold',
                                zIndex: 1
                            }}>
                                {product.sale_text}
                            </div>
                        )}
                        <img
                            src={product.image}
                            alt={product.name}
                            onError={(e) => {
                                e.target.onerror = null; // Prevent infinite loop
                                e.target.src = '/logo.png';
                                e.target.style.objectFit = 'contain';
                                e.target.style.padding = '20px';
                            }}
                            style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover', aspectRatio: '4/3' }}
                        />
                    </div>

                    {/* Info Section */}
                    <div className="info-section">
                        <h1 style={{
                            fontFamily: 'var(--font-family-heading)',
                            marginBottom: 'var(--spacing-sm)',
                            fontSize: '32px'
                        }}>
                            {product.name}
                        </h1>

                        <div className="price" style={{
                            fontSize: '28px',
                            fontWeight: 'bold',
                            color: 'var(--color-primary)',
                            marginBottom: 'var(--spacing-lg)'
                        }}>
                            ₪{product.price}
                        </div>

                        <p style={{ marginBottom: 'var(--spacing-lg)', lineHeight: '1.6' }}>
                            {product.description || 'תיאור המוצר יופיע כאן. דג טרי ואיכותי ישר מהים לצלחת.'}
                        </p>

                        {/* Cut Type Selection - Only for Fresh Sea (35) and Fresh Pool (37) */}
                        {[35, 37].includes(product.category_id) && (
                            <div className="cut-types" style={{ marginBottom: 'var(--spacing-lg)' }}>
                                <label htmlFor="cut-type-select" style={{ display: 'block', fontSize: '18px', marginBottom: 'var(--spacing-sm)', fontWeight: 'bold' }}>
                                    צורת ורמת ניקוי:
                                </label>
                                <div className="select-wrapper" style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
                                    <select
                                        id="cut-type-select"
                                        value={selectedCutType?.code || ''}
                                        onChange={(e) => {
                                            const type = cutTypes.find(t => t.code === e.target.value);
                                            setSelectedCutType(type);
                                            setError('');
                                        }}
                                        style={{
                                            width: '100%',
                                            padding: '12px 16px',
                                            fontSize: '16px',
                                            border: '1px solid var(--color-border)',
                                            borderRadius: 'var(--radius-md)',
                                            backgroundColor: 'white',
                                            cursor: 'pointer',
                                            appearance: 'none',
                                            backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
                                            backgroundRepeat: 'no-repeat',
                                            backgroundPosition: 'left 12px center',
                                            backgroundSize: '16px',
                                            paddingLeft: '40px'
                                        }}
                                    >
                                        <option value="" disabled>בחר אפשרות...</option>
                                        {cutTypes.map(type => (
                                            <option key={type.code} value={type.code}>
                                                {type.displayname}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                {selectedCutType?.description && (
                                    <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', marginTop: '8px' }}>
                                        {selectedCutType.description}
                                    </p>
                                )}
                            </div>
                        )}

                        {/* Product Comments */}
                        <div className="product-comments" style={{ marginBottom: 'var(--spacing-lg)' }}>
                            <label htmlFor="product-comment" style={{ display: 'block', fontSize: '18px', marginBottom: 'var(--spacing-sm)', fontWeight: 'bold' }}>
                                הערות למנה:
                            </label>
                            <textarea
                                id="product-comment"
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                placeholder="דגשים מיוחדים להזמנה זו..."
                                style={{
                                    width: '100%',
                                    maxWidth: '100%',
                                    minHeight: '80px',
                                    padding: '12px',
                                    fontSize: '16px',
                                    border: '1px solid var(--color-border)',
                                    borderRadius: 'var(--radius-md)',
                                    resize: 'vertical',
                                    fontFamily: 'inherit'
                                }}
                            />
                        </div>

                        <div className="actions" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                            {error && <p style={{ color: 'var(--color-error)' }}>{error}</p>}

                            <div className="flex gap-md" style={{ flexWrap: 'wrap' }}>
                                <div className="quantity-selector" style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    border: '1px solid var(--color-border)',
                                    borderRadius: 'var(--radius-full)',
                                    padding: '4px',
                                    backgroundColor: 'var(--color-background)'
                                }}>
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        style={{ padding: '8px 12px', color: 'var(--color-text-main)' }}
                                    >
                                        <Minus size={20} />
                                    </button>
                                    <span style={{ minWidth: '30px', textAlign: 'center', fontSize: '18px', fontWeight: 'bold' }}>{quantity}</span>
                                    <button
                                        onClick={() => setQuantity(quantity + 1)}
                                        style={{ padding: '8px 12px', color: 'var(--color-text-main)' }}
                                    >
                                        <Plus size={20} />
                                    </button>
                                </div>

                                <button
                                    className="add-to-cart-btn"
                                    onClick={handleAddToCart}
                                    style={{
                                        backgroundColor: 'var(--color-accent)',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: 'var(--radius-full)',
                                        padding: '12px 32px',
                                        fontSize: '18px',
                                        fontWeight: 'bold',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 'var(--spacing-sm)',
                                        cursor: 'pointer',
                                        opacity: (![35, 37].includes(product.category_id) || selectedCutType) ? 1 : 0.7,
                                        flexGrow: 1,
                                        justifyContent: 'center'
                                    }}
                                >
                                    <ShoppingCart size={24} />
                                    הוסף לסל
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </PageWrapper>
    );
};

export default ProductDetail;

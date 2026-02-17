import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import ShareButton from './ShareButton';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <div className="product-card" style={{
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
            transition: 'box-shadow 0.3s ease',
            backgroundColor: 'white',
            display: 'flex',
            flexDirection: 'column'
        }}>
            <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit', flexGrow: 1 }}>
                <div className="image-container" style={{ position: 'relative', aspectRatio: '4/3' }}>
                    {product.sale_text && (
                        <div className="sale-badge" style={{
                            position: 'absolute',
                            top: '10px',
                            right: '10px',
                            backgroundColor: 'var(--color-error)',
                            color: 'white',
                            padding: '4px 8px',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: '14px',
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
                            e.target.onerror = null;
                            e.target.src = '/logo.png';
                            e.target.style.objectFit = 'contain';
                            e.target.style.padding = '10px';
                        }}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                </div>
                <div className="content" style={{ padding: 'var(--spacing-md)' }}>
                    <h3 style={{
                        fontSize: '18px',
                        marginBottom: 'var(--spacing-sm)',
                        fontFamily: 'var(--font-family-heading)'
                    }}>
                        {product.name}
                    </h3>
                </div>
            </Link>

            <div className="actions" style={{ padding: '0 var(--spacing-md) var(--spacing-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="price" style={{
                    fontSize: '20px',
                    fontWeight: 'bold',
                    color: 'var(--color-primary)'
                }}>
                    ₪{product.price}
                </span>

                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <ShareButton title={product.name} url={`/product/${product.id}`} />
                    <button
                        className="add-to-cart"
                        onClick={() => addToCart(product)}
                        style={{
                            backgroundColor: 'var(--color-accent)',
                            color: 'white',
                            border: 'none',
                            borderRadius: 'var(--radius-full)',
                            padding: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer'
                        }}
                        aria-label="Add to cart"
                    >
                        <ShoppingCart size={20} />
                    </button>
                </div>
            </div>
        </div >
    );
};

export default ProductCard;

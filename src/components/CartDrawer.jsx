import React, { useRef, useEffect } from 'react';
import { X, Plus, Minus, Send } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

const CartDrawer = () => {
    const { cartItems, removeFromCart, updateQuantity, total, isCartOpen, toggleCart } = useCart();
    const drawerRef = useRef(null);

    // Close drawer when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (drawerRef.current && !drawerRef.current.contains(event.target) && isCartOpen) {
                toggleCart();
            }
        };

        if (isCartOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isCartOpen, toggleCart]);

    const getCartItemKey = (item) => `${item.id}-${item.selectedCutType?.code || 'default'}`;

    const handleCheckout = () => {
        const phoneNumber = '972500000000'; // Replace with actual business number
        let message = 'היי, אשמח להזמין:\n';

        cartItems.forEach(item => {
            const cutType = item.selectedCutType ? ` (${item.selectedCutType.displayname})` : '';
            const comment = item.comment ? ` [הערה: ${item.comment}]` : '';
            message += `- ${item.quantity}x ${item.name}${cutType}${comment} - ₪${item.price * item.quantity}\n`;
        });

        message += `\nסה"כ לתשלום: ₪${total}`;

        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    if (!isCartOpen) return null;

    return (
        <div className="cart-drawer-overlay" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 1000,
            display: 'flex',
            justifyContent: 'flex-end'
        }}>
            <div
                ref={drawerRef}
                className="cart-drawer"
                style={{
                    width: '100%',
                    maxWidth: '350px',
                    height: '100%',
                    backgroundColor: 'white',
                    boxShadow: '-2px 0 8px rgba(0,0,0,0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    direction: 'rtl'
                }}
            >
                <div className="drawer-header" style={{
                    padding: '20px',
                    borderBottom: '1px solid var(--color-border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <h2 style={{ fontFamily: 'var(--font-family-heading)', fontSize: '20px' }}>סל קניות ({cartItems.reduce((acc, item) => acc + item.quantity, 0)})</h2>
                    <button onClick={toggleCart} aria-label="Close cart">
                        <X size={24} />
                    </button>
                </div>

                <div className="drawer-content" style={{ flexGrow: 1, overflowY: 'auto', padding: '20px' }}>
                    {cartItems.length === 0 ? (
                        <div className="empty-cart text-center">
                            <p>הסל שלך ריק</p>
                            <button
                                onClick={toggleCart}
                                style={{
                                    marginTop: '10px',
                                    color: 'var(--color-primary)',
                                    textDecoration: 'underline'
                                }}
                            >
                                התחל לקנות
                            </button>
                        </div>
                    ) : (
                        <ul className="cart-items">
                            {cartItems.map((item, index) => {
                                const itemKey = getCartItemKey(item);
                                return (
                                    <li key={itemKey} style={{ marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '20px' }}>
                                        <div className="flex gap-md">
                                            <img src={item.image} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px' }} />
                                            <div style={{ flexGrow: 1 }}>
                                                <h4 style={{ fontSize: '16px', marginBottom: '4px' }}>{item.name}</h4>
                                                {item.selectedCutType && (
                                                    <div style={{ fontSize: '14px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>
                                                        {item.selectedCutType.displayname}
                                                    </div>
                                                )}
                                                {item.comment && (
                                                    <div style={{ fontSize: '14px', color: 'var(--color-text-secondary)', marginBottom: '4px', fontStyle: 'italic' }}>
                                                        הערה: {item.comment}
                                                    </div>
                                                )}
                                                <div className="price" style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>₪{item.price}</div>
                                            </div>
                                        </div>
                                        <div className="flex justify-between items-center" style={{ marginTop: '10px' }}>
                                            <div className="quantity-controls flex items-center gap-sm" style={{ border: '1px solid #ddd', borderRadius: '4px', padding: '2px' }}>
                                                <button onClick={() => updateQuantity(itemKey, item.quantity - 1)} style={{ padding: '4px' }}>
                                                    <Minus size={16} />
                                                </button>
                                                <span style={{ minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                                                <button onClick={() => updateQuantity(itemKey, item.quantity + 1)} style={{ padding: '4px' }}>
                                                    <Plus size={16} />
                                                </button>
                                            </div>
                                            <div className="item-total" style={{ fontWeight: 'bold' }}>
                                                ₪{item.price * item.quantity}
                                            </div>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className="drawer-footer" style={{ padding: '20px', borderTop: '1px solid var(--color-border)', backgroundColor: '#f9f9f9' }}>
                        <div className="total flex justify-between items-center" style={{ marginBottom: '20px', fontSize: '18px', fontWeight: 'bold' }}>
                            <span>סה"כ:</span>
                            <span>₪{total}</span>
                        </div>
                        <button
                            onClick={handleCheckout}
                            style={{
                                width: '100%',
                                backgroundColor: '#25D366', // WhatsApp green
                                color: 'white',
                                padding: '12px',
                                borderRadius: 'var(--radius-full)',
                                fontWeight: 'bold',
                                fontSize: '16px',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                gap: '8px'
                            }}
                        >
                            <Send size={20} />
                            הזמן ב-WhatsApp
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartDrawer;

import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        try {
            const savedCart = localStorage.getItem('cart');
            if (!savedCart) return [];
            const parsed = JSON.parse(savedCart);
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            console.error('Invalid cart in localStorage, resetting cart.', error);
            localStorage.removeItem('cart');
            return [];
        }
    });
    const [isCartOpen, setIsCartOpen] = useState(false);

    useEffect(() => {
        try {
            localStorage.setItem('cart', JSON.stringify(cartItems));
        } catch (error) {
            console.error('Could not persist cart to localStorage.', error);
        }
    }, [cartItems]);

    // Generate a unique key for cart items based on ID, cut type, and comment
    const getCartItemKey = (item) => `${item.id}-${item.selectedCutType?.code || 'default'}-${(item.comment || '').trim()}`;

    const addToCart = (product, amount = 1) => {
        setCartItems(prevItems => {
            const itemKey = getCartItemKey(product);
            const existingItem = prevItems.find(item => getCartItemKey(item) === itemKey);

            if (existingItem) {
                return prevItems.map(item =>
                    getCartItemKey(item) === itemKey ? { ...item, quantity: item.quantity + amount } : item
                );
            }
            return [...prevItems, { ...product, quantity: amount }];
        });
        setIsCartOpen(true);
    };

    const removeFromCart = (itemKey) => {
        setCartItems(prevItems => prevItems.filter(item => getCartItemKey(item) !== itemKey));
    };

    const updateQuantity = (itemKey, quantity) => {
        if (quantity < 1) {
            removeFromCart(itemKey);
            return;
        }
        setCartItems(prevItems =>
            prevItems.map(item =>
                getCartItemKey(item) === itemKey ? { ...item, quantity } : item
            )
        );
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const toggleCart = () => setIsCartOpen(!isCartOpen);

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            total,
            isCartOpen,
            setIsCartOpen,
            toggleCart,
            getCartItemKey // Export helper if needed by consumers
        }}>
            {children}
        </CartContext.Provider>
    );
};

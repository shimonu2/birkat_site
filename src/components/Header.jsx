import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { useCart } from '../context/CartContext';
import { fetchCategories } from '../services/api';

const Header = () => {
    const { toggleCart, cartItems } = useCart();
    const itemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
    const [categories, setCategories] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isKosherModalOpen, setIsKosherModalOpen] = useState(false);
    const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 768);
    const navigate = useNavigate();

    useEffect(() => {
        const loadCategories = async () => {
            try {
                const data = await fetchCategories();
                setCategories(data);
            } catch (error) {
                console.error('Error loading categories for header:', error);
            }
        };
        loadCategories();
    }, []);

    useEffect(() => {
        const onResize = () => setIsDesktop(window.innerWidth >= 768);
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/catalog?search=${encodeURIComponent(searchTerm)}`);
            setIsMobileMenuOpen(false);
        }
    };

    const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

    return (
        <header className="header" style={{ position: 'sticky', top: 0, zIndex: 100 }}>
            {/* Top Bar - White */}
            <div className="top-bar" style={{ backgroundColor: 'white', padding: isDesktop ? '8px 0' : '10px 0', borderBottom: '1px solid #eee' }}>
                <div className="container flex justify-between items-center" style={{ position: 'relative' }}>

                    {/* Right Side: Logo & Basad */}
                    <div className="right-section flex items-center gap-sm">
                        <Link to="/" className="flex items-center gap-sm" style={{ textDecoration: 'none' }}>
                            <img
                                src="https://birkat-hayam.co.il/wp-content/uploads/2023/09/logo-4.png"
                                alt="ברכת הים"
                                style={{ height: isDesktop ? '53px' : '70px', objectFit: 'contain' }}
                            />
                            <span style={{
                                fontSize: isDesktop ? '11px' : '14px',
                                fontWeight: 'bold',
                                color: 'var(--color-text-secondary)',
                                fontFamily: 'var(--font-family-heading)',
                                marginRight: isDesktop ? '8px' : '10px'
                            }}>
                                בס״ד
                            </span>
                        </Link>

                        {/* Kosher Certificate Link */}
                        <button
                            onClick={() => setIsKosherModalOpen(true)}
                            style={{
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                padding: 0,
                                marginRight: '15px'
                            }}
                            title="תעודת כשרות"
                        >
                            <img
                                src="/images/kosher2.png"
                                alt="כשרות"
                                style={{ height: isDesktop ? '38px' : '50px', objectFit: 'contain' }}
                            />
                        </button>

                        {/* Desktop Nav Links - Near Logo */}
                        <div className="hidden md:flex gap-md text-sm font-bold text-gray-700 mr-4">
                            <Link to="/about">אודות</Link>
                            <Link to="/contact">צור קשר</Link>
                        </div>
                    </div>

                    {/* Left Side: Cart & Search */}
                    <div className="left-actions flex items-center gap-sm">
                        {/* Mobile Menu Toggle */}
                        <button
                            className="mobile-menu-btn md:hidden"
                            aria-label="Menu"
                            onClick={toggleMobileMenu}
                            style={{ marginLeft: '10px' }}
                        >
                            <Menu size={24} color="var(--color-primary)" />
                        </button>

                        <button
                            aria-label="Cart"
                            onClick={toggleCart}
                            style={{ position: 'relative' }}
                        >
                            <ShoppingCart size={24} color="var(--color-primary)" />
                            {itemCount > 0 && (
                                <span style={{
                                    position: 'absolute',
                                    top: '-8px',
                                    right: '-8px',
                                    backgroundColor: 'var(--color-accent)',
                                    color: 'white',
                                    borderRadius: '50%',
                                    width: '18px',
                                    height: '18px',
                                    fontSize: '12px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    {itemCount}
                                </span>
                            )}
                        </button>

                        <ThemeToggle />

                        {/* Desktop Search Bar */}
                        <form onSubmit={handleSearch} className="search-form hidden md:flex" style={{ marginRight: '16px' }}>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type="text"
                                    placeholder="מה מחפשים?"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    style={{
                                        padding: '8px 36px 8px 16px',
                                        borderRadius: 'var(--radius-full)',
                                        border: '1px solid var(--color-border)',
                                        backgroundColor: '#f8f9fa',
                                        width: '250px',
                                        fontSize: '14px'
                                    }}
                                />
                                <button type="submit" style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)' }}>
                                    <Search size={18} color="var(--color-text-secondary)" />
                                </button>
                            </div>
                        </form>
                    </div>

                </div>
            </div>

            {/* Bottom Bar - Dark - Categories (Desktop) */}
            <nav className="category-nav hidden md:block" style={{ backgroundColor: 'var(--color-primary)', color: 'white' }}>
                <div className="container">
                    <ul className="flex justify-center flex-wrap" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {categories.map(category => (
                            <li key={category.id}>
                                <Link
                                    to={`/catalog?category=${category.id}`}
                                    style={{
                                        display: 'block',
                                        padding: '12px 20px',
                                        color: 'white',
                                        textDecoration: 'none',
                                        fontSize: '16px',
                                        fontWeight: '500',
                                        transition: 'background-color 0.2s'
                                    }}
                                    onMouseOver={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                                    onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
                                >
                                    {category.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>

            {/* Mobile Menu Drawer */}
            {isMobileMenuOpen && (
                <div className="mobile-menu-overlay" style={{
                    position: 'fixed',
                    top: '101px', // Height of top bar approx
                    left: 0,
                    width: '100%',
                    height: 'calc(100vh - 101px)',
                    backgroundColor: 'white',
                    zIndex: 99,
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '20px',
                    overflowY: 'auto'
                }}>
                    {/* Mobile Search */}
                    <form onSubmit={handleSearch} className="search-form" style={{ width: '100%', maxWidth: '520px' }}>
                        <div style={{ position: 'relative' }}>
                            <input
                                type="text"
                                placeholder="מה מחפשים?"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{
                                    padding: '12px 40px 12px 16px',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--color-border)',
                                    backgroundColor: '#f8f9fa',
                                    width: '100%',
                                    fontSize: '16px'
                                }}
                            />
                            <button type="submit" style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)' }}>
                                <Search size={20} color="var(--color-text-secondary)" />
                            </button>
                        </div>
                    </form>

                    {/* Mobile Menu Links */}
                    <div className="mobile-links" style={{ display: 'flex', flexDirection: 'column', gap: '5px', width: '100%', maxWidth: '520px', textAlign: 'center' }}>
                        <Link
                            to="/about"
                            onClick={() => setIsMobileMenuOpen(false)}
                            style={{ padding: '16px 0', borderBottom: '1px solid #eee', fontSize: '18px', fontWeight: '500' }}
                        >
                            אודות
                        </Link>
                        <Link
                            to="/contact"
                            onClick={() => setIsMobileMenuOpen(false)}
                            style={{ padding: '16px 0', borderBottom: '1px solid #eee', fontSize: '18px', fontWeight: '500' }}
                        >
                            צור קשר
                        </Link>
                    </div>

                    {/* Mobile Categories */}
                    <div className="mobile-categories" style={{ width: '100%', maxWidth: '520px', textAlign: 'center' }}>
                        <h3 style={{ marginBottom: '10px', fontSize: '18px', fontWeight: 'bold' }}>קטגוריות</h3>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {categories.map(category => (
                                <li key={category.id} style={{ borderBottom: '1px solid #eee' }}>
                                    <Link
                                        to={`/catalog?category=${category.id}`}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        style={{
                                            display: 'block',
                                            padding: '16px 0', // Increased touch target
                                            color: 'var(--color-text-main)',
                                            fontSize: '16px'
                                        }}
                                    >
                                        {category.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}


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
        </header >
    );
};

export default Header;

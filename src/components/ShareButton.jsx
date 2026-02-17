import React, { useState, useRef, useEffect } from 'react';
import { Share2, MessageCircle, MessageSquare } from 'lucide-react';

const ShareButton = ({ title, url, className = '' }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: title,
                    text: title,
                    url: url,
                });
            } catch (error) {
                console.error('Error sharing:', error);
            }
        } else {
            setIsOpen(!isOpen);
        }
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    const fullUrl = url.startsWith('http') ? url : `${window.location.origin}${url}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${title} ${fullUrl}`)}`;
    const smsUrl = `sms:?body=${encodeURIComponent(`${title} ${fullUrl}`)}`;

    return (
        <div className={`share-button-container ${className}`} ref={dropdownRef} style={{ position: 'relative', display: 'inline-block' }}>
            <button
                onClick={handleShare}
                className="share-trigger"
                style={{
                    padding: '8px',
                    borderRadius: '50%',
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'background-color 0.2s',
                    color: 'var(--color-text-main)'
                }}
                aria-label="Share"
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.05)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
                <Share2 size={20} />
            </button>

            {isOpen && (
                <div
                    className="share-dropdown"
                    style={{
                        position: 'absolute',
                        bottom: '100%', // Open upwards to avoid being cut off if at bottom
                        right: '0',
                        marginBottom: '8px',
                        width: '180px',
                        backgroundColor: 'white',
                        borderRadius: '8px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                        zIndex: 50,
                        border: '1px solid var(--color-border)',
                        overflow: 'hidden'
                    }}
                >
                    <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 16px',
                            textDecoration: 'none',
                            color: 'var(--color-text-main)',
                            borderBottom: '1px solid var(--color-border-light, #eee)',
                            fontSize: '14px',
                            transition: 'background-color 0.2s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f9fafb'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
                    >
                        <MessageCircle size={18} color="#25D366" />
                        <span>WhatsApp</span>
                    </a>
                    <a
                        href={smsUrl}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 16px',
                            textDecoration: 'none',
                            color: 'var(--color-text-main)',
                            fontSize: '14px',
                            transition: 'background-color 0.2s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f9fafb'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
                    >
                        <MessageSquare size={18} color="#3b82f6" />
                        <span>SMS</span>
                    </a>
                </div>
            )}
        </div>
    );
};

export default ShareButton;

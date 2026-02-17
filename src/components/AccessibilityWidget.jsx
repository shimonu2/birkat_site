import React, { useState, useEffect } from 'react';
import { Accessibility, X, Type, Sun, Link as LinkIcon, EyeOff, FileType, RotateCcw, Info } from 'lucide-react';

const AccessibilityWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [fontSize, setFontSize] = useState(0); // 0, 1, 2, 3
    const [contrast, setContrast] = useState('normal'); // normal, gentle, high, monochrome
    const [highlightLinks, setHighlightLinks] = useState(false);
    const [blockAnimations, setBlockAnimations] = useState(false);
    const [readableFont, setReadableFont] = useState(false);

    useEffect(() => {
        // Apply classes to body
        const body = document.body;

        // Font Size
        body.classList.remove('acc-fs-1', 'acc-fs-2', 'acc-fs-3');
        if (fontSize > 0) body.classList.add(`acc-fs-${fontSize}`);

        // Contrast
        body.classList.remove('acc-contrast-gentle', 'acc-contrast-high', 'acc-contrast-mono');
        if (contrast === 'gentle') body.classList.add('acc-contrast-gentle');
        if (contrast === 'high') body.classList.add('acc-contrast-high');
        if (contrast === 'monochrome') body.classList.add('acc-contrast-mono');

        // Other toggles
        body.classList.toggle('acc-highlight-links', highlightLinks);
        body.classList.toggle('acc-block-animations', blockAnimations);
        body.classList.toggle('acc-readable-font', readableFont);

    }, [fontSize, contrast, highlightLinks, blockAnimations, readableFont]);

    const resetSettings = () => {
        setFontSize(0);
        setContrast('normal');
        setHighlightLinks(false);
        setBlockAnimations(false);
        setReadableFont(false);
    };

    return (
        <div className={`accessibility-widget ${isOpen ? 'open' : ''}`} style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: '10px'
        }}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                aria-label="תפריט נגישות"
                title="נגישות"
                style={{
                    backgroundColor: '#e6e6e6',
                    color: '#333',
                    border: '1px solid #ccc',
                    borderRadius: '50%',
                    width: '52px',
                    height: '52px',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
                    cursor: 'pointer'
                }}
            >
                <Accessibility size={24} />
            </button>

            {isOpen && (
                <div className="acc-menu" style={{
                    backgroundColor: 'white',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                    padding: '10px',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                    width: '300px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '8px', borderBottom: '1px solid #eee' }}>
                        <h3 style={{ margin: 0, fontSize: '18px' }}>תפריט נגישות</h3>
                        <div style={{ cursor: 'pointer' }} onClick={() => setIsOpen(false)}><X size={20} /></div>
                    </div>

                    {/* Font Size */}
                    <button onClick={() => setFontSize((prev) => (prev + 1) % 4)} className="acc-btn">
                        <Type size={18} />
                        <span>גודל טקסט ({fontSize === 0 ? 'רגיל' : `+${fontSize}`})</span>
                    </button>

                    {/* Contrast */}
                    <button onClick={() => {
                        const modes = ['normal', 'gentle', 'high', 'monochrome'];
                        const nextIndex = (modes.indexOf(contrast) + 1) % modes.length;
                        setContrast(modes[nextIndex]);
                    }} className="acc-btn">
                        <Sun size={18} />
                        <span>ניגודיות ({contrast === 'normal' ? 'רגילה' : contrast === 'gentle' ? 'עדינה' : contrast === 'high' ? 'גבוהה' : 'מונוכרום'})</span>
                    </button>

                    {/* Highlight Links */}
                    <button onClick={() => setHighlightLinks(!highlightLinks)} className={`acc-btn ${highlightLinks ? 'active' : ''}`}>
                        <LinkIcon size={18} />
                        <span>הדגשת קישורים</span>
                    </button>

                    {/* Block Animations */}
                    <button onClick={() => setBlockAnimations(!blockAnimations)} className={`acc-btn ${blockAnimations ? 'active' : ''}`}>
                        <EyeOff size={18} />
                        <span>חסימת אנימציה</span>
                    </button>

                    {/* Readable Font */}
                    <button onClick={() => setReadableFont(!readableFont)} className={`acc-btn ${readableFont ? 'active' : ''}`}>
                        <FileType size={18} />
                        <span>פונט קריא</span>
                    </button>

                    <div style={{ borderTop: '1px solid #eee', margin: '5px 0' }}></div>

                    {/* Reset */}
                    <button onClick={resetSettings} className="acc-btn">
                        <RotateCcw size={18} />
                        <span>איפוס הגדרות</span>
                    </button>

                    {/* Info / Download */}
                    <a href="#" className="acc-btn" style={{ textDecoration: 'none', color: 'inherit' }} onClick={(e) => e.preventDefault()}>
                        <Info size={18} />
                        <span>הצהרת נגישות</span>
                    </a>
                </div>
            )}
            <style>{`
                .acc-btn {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    width: 100%;
                    padding: 10px;
                    background: none;
                    border: 1px solid #eee;
                    border-radius: 4px;
                    cursor: pointer;
                    text-align: right;
                    font-size: 16px;
                    transition: background 0.2s;
                }
                .acc-btn:hover {
                    background-color: #f5f5f5;
                }
                .acc-btn.active {
                    background-color: #e6f7ff;
                    border-color: #1890ff;
                    font-weight: bold;
                }
            `}</style>
        </div>
    );
};

export default AccessibilityWidget;

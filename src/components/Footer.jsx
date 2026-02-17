import React from 'react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: 'var(--spacing-xl) 0', marginTop: 'auto' }}>
            <div className="container text-center">
                <p>&copy; {new Date().getFullYear()} ברכת הים. כל הזכויות שמורות.</p>
            </div>
        </footer>
    );
};

export default Footer;

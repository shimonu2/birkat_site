import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const PageWrapper = ({ children, className = '' }) => {
    const containerRef = useRef(null);

    useGSAP(() => {
        // Animate the container content on mount
        gsap.fromTo(containerRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
        );
    }, { scope: containerRef });

    return (
        <div ref={containerRef} className={`page-wrapper ${className}`} style={{ width: '100%' }}>
            {children}
        </div>
    );
};

export default PageWrapper;

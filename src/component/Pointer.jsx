import React, { useEffect, useRef, useState } from 'react';
import './Pointer.css'

const Pointer = () => {
    const ringRef = useRef(null);
    const dotRef = useRef(null);

    const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
    const [isMouseDown, setIsMouseDown] = useState(false);

    useEffect(() => {
        const ringEl = ringRef.current;
        const dotEl = dotRef.current;
        if (!ringEl || !dotEl) return;

        let targetX = window.innerWidth / 2;
        let targetY = window.innerHeight / 2;
        let ringX = targetX;
        let ringY = targetY;
        let rafId;

        const lerp = (start, end, factor) => start + (end - start) * factor;

        const animate = () => {
            ringX = lerp(ringX, targetX, 0.15);
            ringY = lerp(ringY, targetY, 0.15);
            ringEl.style.transform = `translate3d(calc(${ringX}px - 50%), calc(${ringY}px - 50%), 0)`;
            dotEl.style.left = `${targetX}px`;
            dotEl.style.top = `${targetY}px`;
            rafId = requestAnimationFrame(animate);
        };

        const handleMouseMove = (e) => {
            targetX = e.clientX;
            targetY = e.clientY;
        };

        const handleMouseDown = () => setIsMouseDown(true);
        const handleMouseUp = () => setIsMouseDown(false);

        const interactiveSelector = 'a, button, [role="button"], input, textarea, select, .cursor-hover';

        const onPointerOver = (e) => {
            const target = e.target.closest(interactiveSelector);
            setIsHoveringInteractive(Boolean(target));
        };
        const onPointerOut = (e) => {
            const toEl = e.relatedTarget;
            const stillInsideInteractive = toEl && toEl.closest && toEl.closest(interactiveSelector);
            if (!stillInsideInteractive) setIsHoveringInteractive(false);
        };

        document.addEventListener('mousemove', handleMouseMove, { passive: true });
        document.addEventListener('mousedown', handleMouseDown);
        document.addEventListener('mouseup', handleMouseUp);
        document.addEventListener('mouseover', onPointerOver, true);
        document.addEventListener('mouseout', onPointerOut, true);

        animate();

        return () => {
            cancelAnimationFrame(rafId);
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mousedown', handleMouseDown);
            document.removeEventListener('mouseup', handleMouseUp);
            document.removeEventListener('mouseover', onPointerOver, true);
            document.removeEventListener('mouseout', onPointerOut, true);
        };
    }, []);

    return (
        <div>
            <div ref={ringRef} className={`cursor ${isMouseDown ? 'click' : ''} ${isHoveringInteractive ? 'hover' : ''}`}></div>
            <div ref={dotRef} className={`cursor2 ${isMouseDown ? 'cursorinnerhover' : ''} ${isHoveringInteractive ? 'hovering' : ''}`}></div>
        </div>
    );
};

export default Pointer;

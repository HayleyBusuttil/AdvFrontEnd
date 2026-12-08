import type { ReactNode } from 'react';
//ReactLenis - provides smooth scrolling
import { ReactLenis, useLenis } from 'lenis/react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

function ScrollSync() {

    const lenis = useLenis();

    useLenis(() => {
        ScrollTrigger.update(); //sync GSAP with Lenis scroll position
    });

    return null;
}

function SmoothScroll({ children }: { children: ReactNode }) {

    return (
        <ReactLenis
            root
            options={{
                autoRaf: true, //Automatically manages the animation loop
                lerp: 0.1, //controls the smoothness of the scroll, lower values = smoother
                smoothWheel: !window.matchMedia( //smoothWheel enables smooth mouse wheel scrolling
                    '(prefers-reduced-motion: reduce)'
                ).matches
            }}
        >
            <ScrollSync />

            {children}

        </ReactLenis>
    );
}

export default SmoothScroll;
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
    const footerRef = useRef(null);
    const dividerRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: footerRef.current,
                start: "top 95%",
                toggleActions: "play none none none"
            }
        });

        // Divider width animation
        tl.fromTo(dividerRef.current,
            { width: "0%" },
            { width: "100%", duration: 0.8, ease: "power3.out" }
        );

        // Footer entrance animation
        tl.fromTo(footerRef.current,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
            "-=0.4"
        );

        return () => {
            ScrollTrigger.getAll().forEach(st => st.kill());
        };
    }, []);

    return (
        <footer ref={footerRef} className="py-12 bg-obsidian relative overflow-hidden">
            <div className="container mx-auto px-6">
                {/* GSAP Divider Line */}
                <div
                    ref={dividerRef}
                    className="h-[1px] bg-electric-blue/50 shadow-[0_0_10px_rgba(0,243,255,0.3)] mx-auto mb-8"
                ></div>

                <div className="flex justify-center items-center">
                    <p
                        ref={textRef}
                        className="text-gray-500 text-sm md:text-base font-medium transition-all duration-300 cursor-default hover:text-electric-blue hover:drop-shadow-[0_0_8px_rgba(0,243,255,0.6)]"
                    >
                        © 2026 Created by <span className="text-white hover:text-electric-blue">Rushikesh</span>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

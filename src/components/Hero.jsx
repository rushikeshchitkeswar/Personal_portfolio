import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useTypewriterLoop } from '../hooks/useTypewriter';

const Hero = () => {
    const containerRef = useRef(null);
    const textContainerRef = useRef(null);
    const imageRef = useRef(null);
    const buttonRef = useRef(null);
    const resumeRef = useRef(null);
    const roleText = useTypewriterLoop(['Front-End Developer', 'UI/UX Designer'], 100, 50, 2000);

    useEffect(() => {
        let mm = gsap.matchMedia();

        mm.add("(min-width: 768px)", () => {
            // Desktop Animations
            const tl = gsap.timeline();

            tl.fromTo(textContainerRef.current.children,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out', delay: 0.5 }
            );

            tl.fromTo(imageRef.current,
                { x: 50, opacity: 0, scale: 0.9 },
                { x: 0, opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out' },
                "-=0.8"
            );

            gsap.to(imageRef.current, {
                y: 15,
                duration: 2.5,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });
        });

        mm.add("(max-width: 767px)", () => {
            // Mobile Animations
            gsap.fromTo(textContainerRef.current.children,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.2 }
            );
        });

        return () => mm.revert();
    }, []);

    const handleButtonHover = () => {
        // Scale and Glow Effect
        gsap.to(buttonRef.current, {
            scale: 1.05,
            boxShadow: "0 0 20px rgba(0, 243, 255, 0.4)",
            duration: 0.3,
            ease: 'power1.out'
        });
    };

    const handleButtonLeave = () => {
        gsap.to(buttonRef.current, {
            scale: 1,
            boxShadow: "0 0 20px rgba(0, 243, 255, 0.4)",
            duration: 0.3,
            ease: 'power1.out'
        });
    };





    return (
        <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">

            {/* Grid Background Effect (Optional subtle detail) */}
            <div className="absolute inset-0 z-0 opacity-[0.03]"
                style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }}>
            </div>

            <div ref={containerRef} className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">

                {/* Left Column: Text */}
                <div ref={textContainerRef} className="space-y-6 text-center md:text-left flex flex-col items-center md:items-start">
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight text-white">
                        Rushikesh <span className="text-electric-blue">Chitkeshwar</span>
                    </h1>

                    <div className="text-xl md:text-2xl text-gray-400 font-mono h-8">
                        &gt; {roleText}
                    </div>

                    <p className="text-gray-400 max-w-lg leading-relaxed text-lg mx-auto md:mx-0">
                        Crafting pixel-perfect, high-performance web experiences with a focus on modern aesthetics and user-centric design.
                    </p>

                    <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                        <a
                            href="#contact"
                            ref={buttonRef}
                            onMouseEnter={handleButtonHover}
                            onMouseLeave={handleButtonLeave}
                            className="px-8 py-3 flex justify-center items-center border border-electric-blue text-electric-blue font-semibold rounded hover:bg-electric-blue hover:text-black transition-colors duration-300"
                        >
                            Contact Me
                        </a>

                        <a
                            href="/assets/omla_resume_cropped_cropped.pdf"
                            download
                            ref={resumeRef}
                            onMouseEnter={handleButtonHover}
                            onMouseLeave={handleButtonLeave}
                            className="px-8 py-3 flex justify-center items-center border border-electric-blue text-electric-blue font-semibold rounded hover:bg-electric-blue hover:text-black transition-colors duration-300"
                        >
                            Download Resume
                        </a>
                    </div>
                </div>

                {/* Right Column: Profile Image (Hidden on mobile) */}
                <div className="hidden md:flex justify-center md:justify-end">
                    <div
                        ref={imageRef}
                        className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-gray-800 grayscale hover:grayscale-0 transition-all duration-700 ease-in-out cursor-pointer shadow-2xl"
                    >
                        {/* Placeholder for Profile Image */}
                        <img
                            src="/assets/double.png"
                            alt="Developer Profile"
                            className="w-full h-full object-cover"
                        />

                        {/* Overlay gradient for better text contrast if needed, mostly for aesthetics */}
                        <div className="absolute inset-0 bg-indigo-500/10 mix-blend-overlay"></div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Hero;

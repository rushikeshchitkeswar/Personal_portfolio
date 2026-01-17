import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const About = () => {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const textRef = useRef(null);
    const visualRef = useRef(null);

    useEffect(() => {
        const observerOptions = {
            threshold: 0.2
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Reveal Animations
                    gsap.fromTo(titleRef.current,
                        { y: 30, opacity: 0 },
                        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
                    );

                    gsap.fromTo(textRef.current.children,
                        { y: 30, opacity: 0 },
                        { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: 'power3.out', delay: 0.2 }
                    );

                    gsap.fromTo(visualRef.current,
                        { scale: 0.8, opacity: 0, rotate: -5 },
                        { scale: 1, opacity: 1, rotate: 0, duration: 1, ease: 'back.out(1.7)', delay: 0.4 }
                    );

                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="about"
            ref={sectionRef}
            className="py-24 relative overflow-hidden bg-obsidian"
        >
            {/* Background Grid - Matching Hero */}
            <div className="absolute inset-0 z-0 opacity-[0.03]"
                style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }}>
            </div>

            <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-16">

                {/* Left Column: Text Content */}
                <div className="md:w-1/2 space-y-8">
                    <div ref={titleRef} className="relative inline-block">
                        <h2 className="text-4xl md:text-5xl font-bold text-white">
                            About <span className="text-electric-blue">Me</span>
                        </h2>
                        <div className="absolute -bottom-2 left-0 w-1/2 h-1 bg-electric-blue rounded-full shadow-[0_0_10px_#00f3ff]"></div>
                    </div>

                    <div ref={textRef} className="space-y-6">
                        <p className="text-xl text-gray-200 font-medium leading-relaxed">
                            Hello! I'm a passionate <span className="text-electric-blue">Front-End Developer</span> dedicated to bridging the gap between design and technology.
                        </p>

                        <p className="text-gray-400 text-lg leading-relaxed">
                            I thrive on building responsive, user-friendly, and high-performance web applications that provide meaningful experiences. My focus is on writing clean, scalable code and staying at the forefront of modern UI/UX practices.
                        </p>

                        <div className="pt-4">
                            <h3 className="text-white font-semibold mb-4 text-lg">Core Expertise:</h3>
                            <div className="flex flex-wrap gap-3">
                                {['HTML5', 'CSS3', 'JavaScript', 'React', 'GSAP', 'Tailwind', 'Node.js', 'Express.js', 'MongoDB', 'Java'].map((skill) => (
                                    <span key={skill} className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300 backdrop-blur-sm">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <button className="mt-8 px-8 py-3 border border-electric-blue text-electric-blue font-semibold rounded hover:bg-electric-blue hover:text-black transition-colors duration-300">
                            <a href="#skills">View Skills</a>

                        </button>
                    </div>
                </div>

                {/* Right Column: Visual Illustration */}
                <div className="md:w-1/2 flex justify-center">
                    <div
                        ref={visualRef}
                        className="relative w-full max-w-md aspect-square"
                    >
                        {/* Modern Abstract Developer Illustration using CSS/SVG elements */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-cyan-500/10 rounded-2xl border border-white/5 backdrop-blur-sm overflow-hidden">
                            {/* Decorative elements */}
                            <div className="absolute top-10 left-10 w-32 h-32 bg-electric-blue/20 blur-3xl rounded-full"></div>
                            <div className="absolute bottom-10 right-10 w-40 h-40 bg-purple-600/10 blur-3xl rounded-full"></div>

                            {/* SVG Illustration - Code Editor Concept */}
                            <svg viewBox="0 0 400 400" className="w-full h-full p-12 opacity-80" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="50" y="80" width="300" height="240" rx="12" fill="#1e1e1e" stroke="#00f3ff" strokeWidth="2" />
                                <circle cx="75" cy="105" r="5" fill="#ff5f56" />
                                <circle cx="95" cy="105" r="5" fill="#ffbd2e" />
                                <circle cx="115" cy="105" r="5" fill="#27c93f" />

                                <rect x="80" y="140" width="120" height="8" rx="4" fill="#00f3ff" opacity="0.6" />
                                <rect x="80" y="165" width="240" height="8" rx="4" fill="#ffffff" opacity="0.2" />
                                <rect x="80" y="190" width="180" height="8" rx="4" fill="#ffffff" opacity="0.2" />

                                <path d="M220 220L280 280M280 220L220 280" stroke="#00f3ff" strokeWidth="15" strokeLinecap="round" opacity="0.4" />

                                <rect x="80" y="240" width="100" height="8" rx="4" fill="#60a5fa" opacity="0.6" />
                                <rect x="190" y="240" width="80" height="8" rx="4" fill="#ffffff" opacity="0.2" />

                                <rect x="80" y="265" width="220" height="8" rx="4" fill="#ffffff" opacity="0.1" />
                            </svg>

                            {/* Floating Tech Badges */}
                            <div className="absolute top-[20%] right-[10%] p-3 bg-obsidian/80 border border-white/10 rounded-lg shadow-xl animate-bounce" style={{ animationDuration: '3s' }}>
                                <div className="text-electric-blue text-xs font-mono">&lt;react /&gt;</div>
                            </div>
                            <div className="absolute bottom-[25%] left-[5%] p-3 bg-obsidian/80 border border-white/10 rounded-lg shadow-xl animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
                                <div className="text-purple-400 text-xs font-mono">&#123; js &#125;</div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* Background Decorative Blobs */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-64 bg-cyan-600/5 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-0 left-10 w-48 h-48 bg-blue-600/5 blur-[100px] rounded-full"></div>
        </section>
    );
};

export default About;

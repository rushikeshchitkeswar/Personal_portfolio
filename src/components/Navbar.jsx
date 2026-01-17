import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';

const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
    const navRef = useRef(null);
    const linkRefs = useRef([]);
    const mobileMenuRef = useRef(null);
    const mobileLinkRefs = useRef([]);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        // Entrance animation for Navbar
        gsap.fromTo(navRef.current,
            { y: -100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.5 }
        );
    }, []);

    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';

            // GSAP Animation for Menu and Links
            const tl = gsap.timeline();

            tl.set(mobileMenuRef.current, { visibility: 'visible', display: 'flex' });
            tl.fromTo(mobileMenuRef.current,
                { opacity: 0, y: -20 },
                { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }
            );

            const links = mobileLinkRefs.current.filter(el => el !== null);
            if (links.length > 0) {
                tl.fromTo(links,
                    { y: 30, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: 'power2.out' },
                    "-=0.2"
                );
            }
        } else {
            document.body.style.overflow = 'unset';

            gsap.to(mobileMenuRef.current, {
                opacity: 0,
                y: -20,
                duration: 0.3,
                ease: 'power3.in',
                onComplete: () => {
                    gsap.set(mobileMenuRef.current, { visibility: 'hidden', display: 'none' });
                }
            });
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMenuOpen]);

    const handleMouseEnter = (index) => {
        // Only rotate on desktop (md and up)
        if (window.innerWidth >= 768) {
            gsap.to(linkRefs.current[index], {
                rotation: 360,
                color: '#00f3ff', // Electric blue
                duration: 0.6,
                ease: 'back.out(1.7)',
                overwrite: 'auto'
            });
        }
    };

    const handleMouseLeave = (index) => {
        // Reset rotation and color
        gsap.to(linkRefs.current[index], {
            rotation: 0,
            color: '#e0e0e0',
            duration: 0.6,
            ease: 'power2.out',
            overwrite: 'auto'
        });
    };

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <>
            <nav ref={navRef} className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 px-6 py-4 flex justify-between items-center ${isMenuOpen ? 'bg-transparent' : 'glass'}`}>
                {/* Logo */}
                <div className="text-2xl font-bold tracking-tighter text-white relative z-[101]">
                    RUSHIKESH<span className="text-electric-blue">.</span>
                </div>

                {/* Desktop Links */}
                <ul className="hidden md:flex space-x-9">
                    {navLinks.map((link, i) => (
                        <li key={link.name} className="relative group cursor-pointer overflow-hidden">
                            <a
                                href={link.href}
                                ref={el => linkRefs.current[i] = el}
                                onMouseEnter={() => handleMouseEnter(i)}
                                onMouseLeave={() => handleMouseLeave(i)}
                                className="inline-block text-sm font-medium tracking-wide text-gray-300 transition-colors"
                            >
                                {link.name}
                            </a>
                            {/* Active/Hover Indicator */}
                            <span className="absolute -bottom-1 left-1/2 w-0 h-[2px] bg-electric-blue -translate-x-1/2 transition-all duration-300 group-hover:w-full"></span>
                        </li>
                    ))}
                </ul>

                {/* Mobile Menu Trigger (Hamburger) */}
                <div className="md:hidden z-[101] relative cursor-pointer group p-2" onClick={toggleMenu}>
                    <div className={`w-7 h-0.5 bg-white mb-2 transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2.5 bg-electric-blue' : ''}`}></div>
                    <div className={`w-7 h-0.5 bg-white mb-2 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></div>
                    <div className={`w-7 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2.5 bg-electric-blue' : ''}`}></div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div
                ref={mobileMenuRef}
                className="fixed inset-0 z-[90] bg-obsidian/98 backdrop-blur-2xl flex flex-col justify-center items-center"
                style={{ visibility: 'hidden', display: 'none', opacity: 0 }}
            >
                {/* Background Ambience in Menu */}
                <div className="absolute inset-0 bg-electric-blue/5 pointer-events-none"></div>
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-600/10 blur-[120px] rounded-full"></div>

                <ul className="space-y-10 text-center relative z-10 w-full px-6">
                    {navLinks.map((link, i) => (
                        <li key={link.name} className="overflow-hidden p-2">
                            <a
                                href={link.href}
                                ref={el => mobileLinkRefs.current[i] = el}
                                onClick={() => setIsMenuOpen(false)}
                                className="block text-4xl font-extrabold text-white hover:text-electric-blue transition-all duration-300 tracking-tight uppercase"
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
};

export default Navbar;

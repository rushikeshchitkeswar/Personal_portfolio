import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skills = [
    { name: 'HTML5', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
    { name: 'CSS3', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
    { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
    { name: 'Express.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
    { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
    { name: 'SQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
    { name: 'DBMS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
    { name: 'Java', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
];

const SkillCard = ({ skill, index }) => {
    const cardRef = useRef(null);
    const borderRef = useRef(null);
    const logoRef = useRef(null);
    const rotationTween = useRef(null);

    useEffect(() => {
        // Continuous rotation of the gradient border
        rotationTween.current = gsap.to(borderRef.current, {
            rotation: 360,
            duration: 8,
            repeat: -1,
            ease: "none",
        });

        // Subtle floating idle animation for the whole card
        gsap.to(cardRef.current, {
            y: "random(-5, 5)",
            x: "random(-3, 3)",
            duration: "random(2, 4)",
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: Math.random() * 2
        });

        return () => {
            if (rotationTween.current) rotationTween.current.kill();
        };
    }, []);

    const handleMouseEnter = (e) => {
        const rect = cardRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        // Increase border rotation speed and brighten glow
        gsap.to(rotationTween.current, {
            timeScale: 2.5,
            duration: 0.5,
            ease: "power2.out"
        });

        // 3D Tilt + Scale + Glow
        gsap.to(cardRef.current, {
            scale: 1.05,
            rotationY: x * 20,
            rotationX: -y * 20,
            boxShadow: "0 0 30px rgba(0, 243, 255, 0.4)",
            backgroundColor: "rgba(0, 243, 255, 0.05)",
            duration: 0.4,
            ease: "power2.out"
        });

        // Logo Zoom
        gsap.to(logoRef.current, {
            scale: 1.15,
            duration: 0.4,
            ease: "power2.out"
        });
    };

    const handleMouseLeave = () => {
        // Reset speed
        gsap.to(rotationTween.current, {
            timeScale: 1,
            duration: 0.5,
            ease: "power2.inOut"
        });

        // Reset Card
        gsap.to(cardRef.current, {
            scale: 1,
            rotationY: 0,
            rotationX: 0,
            boxShadow: "0 0 0px rgba(0, 243, 255, 0)",
            backgroundColor: "rgba(255, 255, 255, 0.03)",
            duration: 0.5,
            ease: "power2.inOut"
        });

        // Reset Logo
        gsap.to(logoRef.current, {
            scale: 1,
            duration: 0.5,
            ease: "power2.inOut"
        });
    };

    return (
        <div
            ref={cardRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="group relative p-[2px] overflow-hidden rounded-2xl bg-white/5 cursor-pointer aspect-square transition-all duration-500"
            style={{ transformStyle: 'preserve-3d' }}
        >
            {/* Animated Border Background */}
            <div
                ref={borderRef}
                className="absolute inset-[-150%] z-0"
                style={{
                    background: "conic-gradient(from 0deg, transparent, #00f3ff, #0066ff, #bc13fe, #ff00ea, transparent)",
                }}
            />

            {/* Inner Matte/Glassmorphism Content */}
            <div className="relative z-10 w-full h-full bg-obsidian/90 backdrop-blur-xl rounded-[14px] flex items-center justify-center p-8">
                <img
                    ref={logoRef}
                    src={skill.logo}
                    alt={skill.name}
                    className="w-16 h-16 md:w-20 md:h-20 object-contain pointer-events-none filter grayscale group-hover:grayscale-0 transition-all duration-500"
                    style={{ transform: 'translateZ(20px)' }}
                />
            </div>
        </div>
    );
};

const Skills = () => {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const gridRef = useRef(null);

    useEffect(() => {
        // Title reveal
        gsap.fromTo(titleRef.current,
            { y: 30, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: titleRef.current,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            }
        );

        // Grid reveal (staggered cards)
        gsap.fromTo(gridRef.current.children,
            { y: 80, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: gridRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                }
            }
        );

        return () => {
            ScrollTrigger.getAll().forEach(st => st.kill());
        };
    }, []);

    return (
        <section
            id="skills"
            ref={sectionRef}
            className="py-24 relative overflow-hidden bg-obsidian"
        >
            {/* Background Grid - Matching other sections */}
            <div className="absolute inset-0 z-0 opacity-[0.03]"
                style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }}>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div ref={titleRef} className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-white inline-block relative">
                        Skills
                        <div className="absolute -bottom-2 left-0 w-full h-1 bg-electric-blue rounded-full shadow-[0_0_10px_#00f3ff]"></div>
                    </h2>
                </div>

                <div
                    ref={gridRef}
                    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8"
                >
                    {skills.map((skill, index) => (
                        <SkillCard key={skill.name} skill={skill} index={index} />
                    ))}
                </div>
            </div>

            {/* Background Decorative Blobs */}
            <div className="absolute top-1/4 left-0 w-64 h-64 bg-blue-600/5 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-cyan-600/5 blur-[120px] rounded-full"></div>
        </section>
    );
};

export default Skills;

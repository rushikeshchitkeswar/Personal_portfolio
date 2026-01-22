import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        title: 'E-Commerce',
        description: 'A full-stack e-commerce platform with product browsing, cart management, secure authentication, and online order processing.',
        image: '/assets/E-commerce.png',
        liveLink: 'https://e-commerce-frontend-7cd3.onrender.com',
        githubLink: 'https://github.com/rushikeshchitkeswar/E-commerce'
    },
    {
        title: 'Personal Portfolio',
        description: 'A responsive personal portfolio website showcasing my skills, projects, experience, and contact information.',
        image: '/assets/portfolio.jpg',
        liveLink: 'https://rushikehchitkeshwar.netlify.app/',
        githubLink: 'hhttps://github.com/rushikeshchitkeswar/Personal_portfolio'
    },
    {
        title: 'Malware Detection Using Ai',
        description: 'An AI-based malware detection system that analyzes files using machine learning techniques to identify malicious behavior.',
        image: '/assets/malware_ai.png',
        liveLink: '#',
        githubLink: '#'
    },
    {
        title: 'Chat Application',
        description: 'A real-time chat application enabling instant messaging with user authentication using WebSockets/Socket.IO.',
        image: '/assets/chatify.png',
        liveLink: '#',
        githubLink: '#'
    },
    {
        title: 'Cab Service',
        description: 'full-stack cab booking system with real-time ride booking, driver assignment, and fare estimation features.',
        image: '/assets/cab-service.png',
        liveLink: '#',
        githubLink: '#'
    },
    {
        title: 'Ai Resume Builder',
        description: 'A dynamic resume builder that allows users to create, customize, and download ATS-friendly professional resumes.',
        image: '/assets/ai-resume-builder.png',
        liveLink: '#',
        githubLink: '#'
    }
];

const ProjectCard = ({ project }) => {
    const cardRef = useRef(null);
    const imageRef = useRef(null);
    const titleRef = useRef(null);
    const liveBtnRef = useRef(null);
    const githubBtnRef = useRef(null);

    const handleMouseEnter = () => {
        gsap.to(cardRef.current, {
            scale: 1.05,
            boxShadow: '0 0 30px rgba(0, 243, 255, 0.3)',
            duration: 0.4,
            ease: 'power2.out'
        });
        gsap.to(imageRef.current, {
            scale: 1.1,
            duration: 0.6,
            ease: 'power2.out'
        });
    };

    const handleMouseLeave = () => {
        gsap.to(cardRef.current, {
            scale: 1,
            boxShadow: '0 0 0px rgba(0, 243, 255, 0)',
            duration: 0.4,
            ease: 'power2.inOut'
        });
        gsap.to(imageRef.current, {
            scale: 1,
            duration: 0.6,
            ease: 'power2.inOut'
        });
    };

    const handleButtonEnter = (btn) => {
        gsap.to(btn, {
            boxShadow: '0 0 15px rgba(0, 243, 255, 0.5)',
            y: -2,
            duration: 0.3,
            ease: 'power2.out'
        });
    };

    const handleButtonLeave = (btn) => {
        gsap.to(btn, {
            boxShadow: '0 0 0px rgba(0, 243, 255, 0)',
            y: 0,
            duration: 0.3,
            ease: 'power2.inOut'
        });
    };

    return (
        <div
            ref={cardRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="group relative bg-obsidian/90 border border-white/10 rounded-2xl overflow-hidden glass transition-all duration-500"
        >
            {/* Project Image */}
            <div className="relative h-48 md:h-64 overflow-hidden">
                <img
                    ref={imageRef}
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
            </div>

            {/* Project Content */}
            <div className="p-6 space-y-4">
                <h3 ref={titleRef} className="text-2xl font-bold text-white group-hover:text-electric-blue transition-colors">
                    {project.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                    {project.description}
                </p>

                {/* Project Links */}
                <div className="flex gap-4 pt-4">
                    <a
                        href={project.liveLink}
                        ref={liveBtnRef}
                        onMouseEnter={() => handleButtonEnter(liveBtnRef.current)}
                        onMouseLeave={() => handleButtonLeave(liveBtnRef.current)}
                        className="flex-1 text-center py-2 px-4 rounded-lg bg-electric-blue text-black font-bold text-sm transition-all"
                    >
                        Live Project
                    </a>
                    <a
                        href={project.githubLink}
                        ref={githubBtnRef}
                        onMouseEnter={() => handleButtonEnter(githubBtnRef.current)}
                        onMouseLeave={() => handleButtonLeave(githubBtnRef.current)}
                        className="flex-1 text-center py-2 px-4 rounded-lg border border-white/20 text-white font-bold text-sm hover:border-electric-blue/50 transition-all"
                    >
                        GitHub
                    </a>
                </div>
            </div>
        </div>
    );
};

const Projects = () => {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const gridRef = useRef(null);

    useEffect(() => {
        const titleTl = gsap.timeline({
            scrollTrigger: {
                trigger: titleRef.current,
                start: 'top 85%',
                toggleActions: 'play none none none'
            }
        });

        titleTl.fromTo(titleRef.current,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
        );

        const gridTl = gsap.timeline({
            scrollTrigger: {
                trigger: gridRef.current,
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });

        gridTl.fromTo(gridRef.current.children,
            { y: 80, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out' }
        );

        return () => {
            ScrollTrigger.getAll().forEach(st => st.kill());
        };
    }, []);

    return (
        <section id="projects" ref={sectionRef} className="py-24 relative overflow-hidden bg-obsidian">
            {/* Background Grid - Matching other sections */}
            <div className="absolute inset-0 z-0 opacity-[0.03]"
                style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }}>
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <div ref={titleRef} className="inline-block relative mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-white">
                        Projects
                    </h2>
                    <div className="absolute -bottom-2 left-0 w-full h-1 bg-electric-blue rounded-full shadow-[0_0_10px_#00f3ff]"></div>
                </div>

                <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} />
                    ))}
                </div>
            </div>

            {/* Background Decorative Blobs */}
            <div className="absolute top-1/2 left-0 w-64 h-64 bg-cyan-600/5 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-0 right-10 w-48 h-48 bg-blue-600/5 blur-[100px] rounded-full"></div>
        </section>
    );
};

export default Projects;

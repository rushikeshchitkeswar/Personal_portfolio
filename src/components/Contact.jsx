import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
    const formRef = useRef(null);
    const illusRef = useRef(null);
    const sectionRef = useRef(null);
    const [status, setStatus] = useState(null); // 'submitting', 'success', 'error'

    useEffect(() => {
        let mm = gsap.matchMedia();

        mm.add("(min-width: 1024px)", () => {
            // Desktop/Large Tablet Animations
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                    toggleActions: "play none none none"
                }
            });

            tl.fromTo(formRef.current,
                { x: -80, opacity: 0 },
                { x: 0, opacity: 1, duration: 1, ease: "power3.out" }
            );

            tl.fromTo(illusRef.current,
                { x: 80, opacity: 0 },
                { x: 0, opacity: 1, duration: 1, ease: "power3.out" },
                "-=0.8"
            );

            // Illustration subtle floating
            gsap.to(illusRef.current, {
                y: 15,
                duration: 3,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });
        });

        mm.add("(max-width: 1023px)", () => {
            // Mobile/Small Tablet Animations - Simpler
            gsap.fromTo(formRef.current,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 80%",
                        toggleActions: "play none none none"
                    }
                }
            );
        });

        return () => mm.revert();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');

        const formData = new FormData(e.target);
        formData.append("access_key", "YOUR_ACCESS_KEY_HERE"); // User needs to replace this

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                setStatus('success');
                e.target.reset();
                setTimeout(() => setStatus(null), 5000);
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
        }
    };

    const inputClasses = "w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-500 outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue transition-all duration-300";

    return (
        <section id="contact" ref={sectionRef} className="py-24 relative overflow-hidden bg-obsidian">
            {/* Background Grid */}
            <div className="absolute inset-0 z-0 opacity-[0.03]"
                style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }}>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-white inline-block relative">
                        Contact Me
                        <div className="absolute -bottom-2 left-0 w-full h-1 bg-electric-blue rounded-full shadow-[0_0_10px_#00f3ff]"></div>
                    </h2>
                </div>

                <div className="flex flex-col lg:flex-row gap-16 items-center justify-center">
                    {/* Left Side: Form */}
                    <div ref={formRef} className="w-full lg:w-1/2 max-w-2xl">
                        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-400">Full Name</label>
                                        <input type="text" name="name" required placeholder="John Doe" className={inputClasses} />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-400">Email Address</label>
                                        <input type="email" name="email" required placeholder="john@example.com" className={inputClasses} />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-400">Phone Number</label>
                                    <input type="tel" name="phone" placeholder="+1 (555) 000-0000" className={inputClasses} />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-400">Message</label>
                                    <textarea name="message" required rows="4" placeholder="Your message here..." className={`${inputClasses} resize-none`}></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={status === 'submitting'}
                                    className="w-full py-4 bg-electric-blue text-black font-bold rounded-lg hover:shadow-[0_0_20px_#00f3ff] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group flex items-center justify-center gap-2"
                                >
                                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                                </button>

                                {/* status messages */}
                                {status === 'success' && (
                                    <p className="text-center text-green-400 animate-pulse font-medium">Message sent successfully! I'll get back to you soon.</p>
                                )}
                                {status === 'error' && (
                                    <p className="text-center text-red-400 font-medium">Oops! Something went wrong. Please try again.</p>
                                )}
                            </form>
                        </div>
                    </div>

                    {/* Right Side: Illustration (Desktop Only) */}
                    <div ref={illusRef} className="hidden lg:flex w-full lg:w-1/2 justify-center items-center">
                        <div className="relative w-full max-w-md aspect-square bg-electric-blue/5 rounded-full flex items-center justify-center p-12">
                            <div className="absolute inset-0 border border-electric-blue/10 rounded-full animate-[spin_20s_linear_infinite]"></div>
                            <div className="absolute inset-4 border border-blue-500/10 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>

                            {/* Animated SVG Illustration */}
                            <svg viewBox="0 0 200 200" className="w-full h-full text-electric-blue" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="2" strokeDasharray="10 5" className="opacity-20" />
                                <rect x="50" y="60" width="100" height="80" rx="8" stroke="currentColor" strokeWidth="4" className="drop-shadow-[0_0_8px_rgba(0,243,255,0.5)]" />
                                <path d="M70 140L130 140" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                                <path d="M100 140V160" stroke="currentColor" strokeWidth="4" />
                                <path d="M80 160H120" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                                <circle cx="100" cy="100" r="15" stroke="currentColor" strokeWidth="2" className="animate-pulse" />
                                <path d="M90 100L97 107L110 94" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

                                {/* Floating elements */}
                                <circle cx="40" cy="50" r="5" fill="currentColor" className="animate-bounce" />
                                <rect x="150" y="140" width="10" height="10" rx="2" fill="currentColor" className="animate-pulse" />
                                <path d="M160 60L170 70M170 60L160 70" stroke="currentColor" strokeWidth="2" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* Ambient Background Blobs */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-electric-blue/5 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/5 blur-[120px] rounded-full"></div>
        </section>
    );
};

export default Contact;

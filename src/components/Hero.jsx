import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FaArrowDown, FaChurch, FaCross } from 'react-icons/fa'
import heroImage from '../assets/hero-church.jpg'

const Hero = () => {
    const heroRef = useRef(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible')
                    }
                })
            },
            { threshold: 0.1 }
        )

        const elements = document.querySelectorAll('.fade-in-section')
        elements.forEach(el => observer.observe(el))

        return () => observer.disconnect()
    }, [])

    return (
        <section
            id="home"
            ref={heroRef}
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Background Image with heavier dark overlay */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
                style={{
                    backgroundImage: `url(${heroImage})`,
                    backgroundPosition: 'center 30%',
                    filter: 'brightness(0.45) saturate(1.1)',
                }}
            >
                {/* Primary dark wash — deeper than before */}
                <div className="absolute inset-0 bg-gradient-to-b from-church-blue/85 via-church-blue/75 to-church-blue/90" />
                {/* Bottom-heavy fade to anchor content */}
                <div className="absolute inset-0 bg-gradient-to-t from-church-blue via-church-blue/40 to-church-blue/30" />
                {/* Subtle radial vignette to pull focus to center text */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_35%,_rgba(10,20,45,0.55)_100%)]" />
            </div>

            {/* Animated gold overlay lines */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-1/4 left-0 w-1/3 h-px bg-gradient-to-r from-transparent via-church-gold/20 to-transparent animate-pulse" />
                <div className="absolute bottom-1/4 right-0 w-1/3 h-px bg-gradient-to-r from-transparent via-church-gold/20 to-transparent animate-pulse delay-700" />
                <div className="absolute top-1/3 right-10 w-px h-32 bg-gradient-to-b from-transparent via-church-gold/10 to-transparent" />
                <div className="absolute bottom-1/3 left-10 w-px h-32 bg-gradient-to-b from-transparent via-church-gold/10 to-transparent" />
            </div>

            {/* Content */}
            <div className="container-custom relative z-10 text-center text-white py-32 md:py-40">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="fade-in-section"
                >
                    {/* Small badge */}
                    <div className="inline-flex items-center gap-2 bg-church-gold/20 backdrop-blur-sm border border-church-gold/30 rounded-full px-4 py-1.5 mb-6 text-sm text-church-gold font-medium">
                        <FaCross className="text-xs" />
                        <span>Welcome to IGM</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                        Inspiration Grace
                        <br />
                        <span className="text-gold-gradient">Ministry</span>
                    </h1>

                    <p className="mt-4 text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
                        A Place of <span className="text-church-gold font-medium">Worship</span>,{' '}
                        <span className="text-church-gold font-medium">Healing</span>, and{' '}
                        <span className="text-church-gold font-medium">Transformation</span>
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm text-white/75">
                        <span>📍 No. 7 Iboloji housing Estate Road, Rumuigbo, Opposit MCC, Port Harcourt Rivers State, Nigeria</span>
                        <span className="hidden sm:inline">•</span>
                        <span>📞 07070043359</span>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="mt-10 flex flex-wrap items-center justify-center gap-4"
                    >
                        <a
                            href="#about"
                            onClick={(e) => {
                                e.preventDefault()
                                document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
                            }}
                            className="btn-primary"
                        >
                            Learn More
                            <FaArrowDown className="text-sm" />
                        </a>
                        <a
                            href="#contact"
                            onClick={(e) => {
                                e.preventDefault()
                                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                            }}
                            className="btn-outline border-white/50 text-white hover:bg-white hover:text-church-blue"
                        >
                            Get in Touch
                        </a>
                    </motion.div>

                    {/* Scroll indicator */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2, duration: 0.8 }}
                        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
                    >
                        <span className="text-xs uppercase tracking-widest font-light">Scroll</span>
                        <motion.div
                            animate={{ y: [0, 8, 0] }}
                            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                            className="w-5 h-8 border-2 border-white/30 rounded-full flex justify-center pt-1.5"
                        >
                            <div className="w-0.5 h-2 bg-church-gold rounded-full" />
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}

export default Hero
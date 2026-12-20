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
            {/* Background Image with Overlay */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
                style={{
                    backgroundImage: `url(${heroImage})`,
                    backgroundPosition: 'center 30%',
                }}
            >
                {/* Fallback gradient if image doesn't load */}
                <div className="absolute inset-0 bg-gradient-to-b from-church-blue/70 via-church-blue/60 to-church-blue/80" />
                <div className="absolute inset-0 bg-gradient-to-t from-church-blue/90 via-transparent to-church-blue/30" />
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

                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight">
                        Inspiration Grace
                        <br />
                        <span className="text-gold-gradient">Ministry</span>
                    </h1>

                    <p className="mt-4 text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-light">
                        A Place of <span className="text-church-gold font-medium">Worship</span>,{' '}
                        <span className="text-church-gold font-medium">Healing</span>, and{' '}
                        <span className="text-church-gold font-medium">Transformation</span>
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm text-white/60">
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
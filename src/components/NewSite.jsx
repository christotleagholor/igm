import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaArrowRight, FaBuilding, FaChurch, FaHands, FaPray, FaCross, FaMapMarkerAlt } from 'react-icons/fa'
import church from '../assets/building.jpg'

const NewSite = () => {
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
            id="new-site"
            className="section-padding bg-church-blue relative overflow-hidden"
        >
            {/* Background decorative elements */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNjOWE4NGMiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />

            <div className="absolute top-1/4 right-0 w-96 h-96 bg-church-gold/5 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-church-gold/5 rounded-full blur-3xl" />

            <div className="container-custom relative z-10">
                <div className="fade-in-section text-center mb-12">
                    <span className="text-church-gold font-semibold text-sm uppercase tracking-widest">A New Chapter Begins</span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mt-2">
                        We Are Now on Our New Site
                    </h2>
                    <div className="gold-accent mt-4" />
                    <p className="mt-6 text-white/70 max-w-2xl mx-auto">
                        The Lord has done great things for us! We have moved to our permanent site —
                        a place of worship, healing, and community impact. Come and worship with us.
                    </p>
                </div>

                {/* Large Image Section */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative rounded-2xl overflow-hidden shadow-2xl mb-12"
                >
                    <div className="relative w-full aspect-[16/9] md:aspect-[21/9] bg-church-blue/50">
                        <img
                            src={church}
                            alt="IGM New Permanent Site"
                            className="w-full h-full object-cover"
                            loading="lazy"
                        />
                        {/* Overlay with text */}
                        <div className="absolute inset-0 bg-gradient-to-t from-church-blue/80 via-church-blue/40 to-transparent flex items-end">
                            <div className="p-6 md:p-10 w-full">
                                <div className="flex flex-wrap items-center gap-4 justify-between">
                                    <div>
                                        <h3 className="text-2xl md:text-3xl font-serif font-bold text-white">
                                            Our New Home
                                        </h3>
                                        <p className="text-white/70 text-sm md:text-base mt-1">
                                            A place of worship, healing, and community
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2 bg-green-500/20 backdrop-blur-sm border border-green-400/40 rounded-full px-4 py-2">
                                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                        <FaCross className="text-green-300" />
                                        <span className="text-green-300 font-medium text-sm">Now Open</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Gold corner accents */}
                    <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-church-gold/40 rounded-tl-xl" />
                    <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-church-gold/40 rounded-tr-xl" />
                    <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-church-gold/40 rounded-bl-xl" />
                    <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-church-gold/40 rounded-br-xl" />
                </motion.div>

                {/* Info cards */}
                <div className="grid md:grid-cols-3 gap-6">
                    {[
                        {
                            icon: FaBuilding,
                            title: 'Modern Sanctuary',
                            desc: 'Our state-of-the-art worship center welcomes over 1000 worshippers every service.',
                        },
                        {
                            icon: FaHands,
                            title: 'Community Hub',
                            desc: 'A place for outreach, counseling, and community development programs — now active.',
                        },
                        {
                            icon: FaPray,
                            title: 'Prayer & Retreat',
                            desc: 'Dedicated spaces for prayer, conferences, and spiritual retreats, ready to serve you.',
                        },
                    ].map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                            className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-church-gold/30 transition-all hover:bg-white/10 group"
                        >
                            <item.icon className="text-church-gold text-3xl mb-3 group-hover:scale-110 transition-transform" />
                            <h4 className="text-lg font-serif font-semibold text-white">{item.title}</h4>
                            <p className="text-white/60 text-sm mt-1 leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="mt-12 flex flex-wrap items-center justify-center gap-4"
                >
                    <a
                        href="#contact"
                        onClick={(e) => {
                            e.preventDefault()
                            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                        }}
                        className="inline-flex items-center gap-3 btn-primary"
                    >
                        Partner With Us
                        <FaArrowRight />
                    </a>
                    <a
                        href="#contact"
                        onClick={(e) => {
                            e.preventDefault()
                            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                        }}
                        className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-church-gold text-white font-semibold hover:bg-church-gold-dark transition-all duration-300 shadow-lg hover:shadow-church-gold/30"
                    >
                        <FaMapMarkerAlt />
                        Visit Us
                    </a>
                </motion.div>
            </div>
        </section>
    )
}

export default NewSite
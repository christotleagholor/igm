import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FaCross, FaBible, FaHands, FaHeart, FaUsers, FaPray } from 'react-icons/fa'
import daddy from '../assets/canice.jpg'

const About = () => {
    const sectionRef = useRef(null)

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

    const stats = [
        { label: 'Years of Ministry', value: '15+' },
        { label: 'Weekly Services', value: '5' },
        { label: 'Community Outreach', value: '12' },
        { label: 'Missions Supported', value: '8' },
    ]

    const coreValues = [
        { icon: FaCross, title: 'Faith', desc: 'Unwavering faith in God and His word' },
        { icon: FaHeart, title: 'Love', desc: 'Demonstrating God\'s love to all' },
        { icon: FaHands, title: 'Service', desc: 'Serving our community with humility' },
        { icon: FaPray, title: 'Prayer', desc: 'A house of prayer for all nations' },
    ]

    return (
        <section
            id="about"
            ref={sectionRef}
            className="section-padding bg-church-cream relative overflow-hidden"
        >
            {/* Decorative gold elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-church-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-church-blue/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />

            <div className="container-custom relative z-10">
                <div className="fade-in-section text-center mb-16">
                    <span className="text-church-gold font-semibold text-sm uppercase tracking-widest">About Us</span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-church-blue mt-2">
                        Who We Are
                    </h2>
                    <div className="gold-accent mt-4" />
                    <p className="mt-6 text-lg text-church-blue/70 max-w-2xl mx-auto">
                        Inspiration Grace Ministry is a vibrant Pentecostal church dedicated to
                        spreading the love of Christ and transforming lives through the power of
                        the Holy Spirit.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left - Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="relative"
                    >
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src={daddy}
                                alt="Church congregation"
                                className="w-full h-[400px] object-cover"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-church-blue/60 to-transparent" />
                        </div>
                        {/* Gold accent frame */}
                        <div className="absolute -bottom-4 -right-4 w-32 h-32 border-4 border-church-gold/30 rounded-2xl -z-10" />
                        <div className="absolute -top-4 -left-4 w-24 h-24 border-4 border-church-gold/20 rounded-2xl -z-10" />
                    </motion.div>

                    {/* Right - Content */}
                    <div className="space-y-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h3 className="text-2xl md:text-3xl font-serif font-bold text-church-blue">
                                Led by <span className="text-church-gold">Apostle Dr. Canice Okere</span>
                            </h3>
                            <p className="mt-3 text-church-blue/70 leading-relaxed">
                                Under the visionary leadership of our Senior Pastor, Apostle Dr. Canice Okere,
                                IGM has grown into a beacon of hope and spiritual transformation in Port Harcourt
                                and beyond. With a passion for the Word and a heart for the lost, Apostle Okere
                                leads with wisdom, integrity, and apostolic grace.
                            </p>
                            <p className="mt-3 text-church-blue/70 leading-relaxed">
                                Our church is a family of believers committed to worship, discipleship, and
                                community impact. We believe in the full gospel — salvation, healing, deliverance,
                                and the baptism of the Holy Spirit.
                            </p>
                        </motion.div>

                        {/* Core Values */}
                        <div className="grid grid-cols-2 gap-4 pt-4">
                            {coreValues.map((item, index) => (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="bg-white rounded-xl p-4 shadow-sm border border-church-gold/10 card-hover"
                                >
                                    <item.icon className="text-church-gold text-xl mb-2" />
                                    <h4 className="font-semibold text-church-blue text-sm">{item.title}</h4>
                                    <p className="text-xs text-church-blue/60 mt-0.5">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
                >
                    {stats.map((stat, index) => (
                        <div
                            key={stat.label}
                            className="bg-white rounded-2xl p-6 text-center shadow-lg border border-church-gold/10 card-hover"
                        >
                            <div className="text-3xl md:text-4xl font-serif font-bold text-church-gold">
                                {stat.value}
                            </div>
                            <div className="text-sm text-church-blue/60 font-medium mt-1">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}

export default About
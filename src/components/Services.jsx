import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaPrayingHands, FaHandsHelping, FaUserGraduate, FaHeartbeat, FaUsers, FaCross } from 'react-icons/fa'

const Services = ({ openModal }) => {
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

    const services = [
        {
            icon: FaPrayingHands,
            title: 'Sunday Worship',
            desc: 'Powerful worship and word-filled services every Sunday at 5pm. Experience the presence of God through praise, prayer, and prophetic ministry.',
            time: 'Sundays 5:00 PM',
        },
        {
            icon: FaHandsHelping,
            title: 'Wednesday Service',
            desc: 'Mid-week spiritual upliftment with deep Bible study, prayer, and fellowship. A time to be refreshed and renewed in the Spirit.',
            time: 'Wednesdays 10:00 AM',
        },
        {
            icon: FaUserGraduate,
            title: 'Deliverance School',
            desc: 'Equipping believers with spiritual weapons for deliverance and breakthrough. Learn to walk in freedom and authority in Christ.',
            time: 'Coming Soon',
            isComing: true,
        },
        {
            icon: FaHeartbeat,
            title: 'Counselling',
            desc: 'Professional biblical counselling for marriages, families, and individuals. Find healing, restoration, and godly guidance.',
            time: 'Sundays 5:00 PM',
        },
        {
            icon: FaUsers,
            title: 'Community Outreach',
            desc: 'Reaching out to the community with love, food, and the gospel. We believe in practical Christianity that transforms neighborhoods.',
            time: 'Monthly',
        },
        {
            icon: FaCross,
            title: 'Retreat Center',
            desc: 'A sacred space for spiritual retreats, conferences, and personal encounters with God. Coming soon at our new permanent site.',
            time: 'Coming Soon',
            isComing: true,
        },
    ]

    const comingSoonServices = services.filter(s => s.isComing)

    return (
        <section
            id="services"
            className="section-padding bg-church-blue relative overflow-hidden"
        >
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-church-gold/30 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-church-gold/30 to-transparent" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-church-gold/3 rounded-full blur-3xl" />

            <div className="container-custom relative z-10">
                <div className="fade-in-section text-center mb-16">
                    <span className="text-church-gold font-semibold text-sm uppercase tracking-widest">Our Services</span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mt-2">
                        What We Offer
                    </h2>
                    <div className="gold-accent mt-4" />
                    <p className="mt-6 text-white/70 max-w-2xl mx-auto">
                        Join us as we worship, learn, and grow together in the grace and knowledge
                        of our Lord Jesus Christ.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.08 }}
                            className={`group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border transition-all duration-300 ${service.isComing
                                    ? 'border-church-gold/30 hover:border-church-gold/60'
                                    : 'border-white/10 hover:border-church-gold/30'
                                } hover:bg-white/10 hover:-translate-y-1`}
                        >
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-church-gold/20 flex items-center justify-center flex-shrink-0 group-hover:bg-church-gold/30 transition-all">
                                    <service.icon className="text-church-gold text-xl" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-lg font-serif font-semibold text-white">
                                        {service.title}
                                    </h3>
                                    <p className="text-white/60 text-sm mt-1 leading-relaxed">
                                        {service.desc}
                                    </p>
                                    <div className="mt-3 flex items-center justify-between">
                                        <span className="text-xs text-church-gold font-medium">
                                            {service.time}
                                        </span>
                                        {service.isComing && (
                                            <button
                                                onClick={() => openModal(service.title)}
                                                className="text-xs px-3 py-1 rounded-full bg-church-gold/20 text-church-gold hover:bg-church-gold/30 transition-colors"
                                            >
                                                Opening Soon
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Coming Soon Banner */}
                {comingSoonServices.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="mt-12 bg-church-gold/10 border border-church-gold/30 rounded-2xl p-6 text-center"
                    >
                        <p className="text-white/80 text-sm">
                            🔔 <span className="text-church-gold font-semibold">Coming Soon:</span>{' '}
                            {comingSoonServices.map((s, i) => (
                                <span key={s.title}>
                                    {i > 0 && ' • '}
                                    <button
                                        onClick={() => openModal(s.title)}
                                        className="text-church-gold hover:underline font-medium"
                                    >
                                        {s.title}
                                    </button>
                                </span>
                            ))}
                            {' '}— Stay tuned for these exciting new ministries!
                        </p>
                    </motion.div>
                )}
            </div>
        </section>
    )
}

export default Services
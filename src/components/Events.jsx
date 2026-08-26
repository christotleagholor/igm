import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaChurch, FaPray, FaCross } from 'react-icons/fa'

const Events = () => {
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

    const weeklyEvents = [
        {
            day: 'Wednesday',
            time: '10:00 AM',
            title: 'Mid-Week Service',
            description: 'A powerful time of prayer, Bible study, and fellowship. Come and be refreshed in the Spirit.',
            icon: FaPray,
            color: 'gold',
        },
        {
            day: 'Sunday',
            time: '5:00 PM',
            title: 'Sunday Worship & Counselling',
            description: 'Main worship service with powerful preaching and prophetic ministry. Counselling sessions available after service.',
            icon: FaChurch,
            color: 'blue',
        },
    ]

    const upcomingEvents = [
        {
            title: 'Annual Retreat 2026',
            date: 'Coming Soon',
            description: 'A life-changing retreat at our new permanent site. Register now!',
        },
        {
            title: 'Deliverance Conference',
            date: 'Coming Soon',
            description: '3 days of deliverance, healing, and breakthrough.',
        },
        {
            title: 'Community Outreach',
            date: 'Monthly',
            description: 'Serving our community with food, clothing, and the love of Christ.',
        },
    ]

    return (
        <section
            id="events"
            className="section-padding bg-church-cream relative overflow-hidden"
        >
            <div className="absolute top-0 right-0 w-80 h-80 bg-church-gold/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-church-blue/5 rounded-full blur-3xl" />

            <div className="container-custom relative z-10">
                <div className="fade-in-section text-center mb-16">
                    <span className="text-church-gold font-semibold text-sm uppercase tracking-widest">Events</span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-church-blue mt-2">
                        Weekly Gatherings
                    </h2>
                    <div className="gold-accent mt-4" />
                    <p className="mt-6 text-church-blue/70 max-w-2xl mx-auto">
                        Join us for our weekly services and experience the presence of God in
                        a warm and welcoming atmosphere.
                    </p>
                </div>

                {/* Weekly Events */}
                <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    {weeklyEvents.map((event, index) => (
                        <motion.div
                            key={event.day}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`bg-white rounded-2xl p-6 shadow-xl border-l-8 ${event.color === 'gold' ? 'border-church-gold' : 'border-church-blue'
                                } card-hover`}
                        >
                            <div className="flex items-start gap-4">
                                <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${event.color === 'gold' ? 'bg-church-gold/20' : 'bg-church-blue/10'
                                    }`}>
                                    <event.icon className={`text-2xl ${event.color === 'gold' ? 'text-church-gold' : 'text-church-blue'
                                        }`} />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 flex-wrap">
                                        <h3 className="text-xl font-serif font-bold text-church-blue">
                                            {event.day}
                                        </h3>
                                        <span className="text-sm font-medium text-church-gold bg-church-gold/10 px-3 py-0.5 rounded-full">
                                            {event.time}
                                        </span>
                                    </div>
                                    <h4 className="text-lg font-semibold text-church-blue/80 mt-1">
                                        {event.title}
                                    </h4>
                                    <p className="text-church-blue/60 text-sm mt-1 leading-relaxed">
                                        {event.description}
                                    </p>
                                    <div className="mt-3 flex items-center gap-4 text-xs text-church-blue/50">
                                        <span className="flex items-center gap-1">
                                            <FaCalendarAlt /> Weekly
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <FaClock /> {event.time}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Upcoming Events */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-16 bg-church-blue rounded-2xl p-8 text-white relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-church-gold/10 rounded-full blur-2xl" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-church-gold/5 rounded-full blur-2xl" />

                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-6">
                            <FaCross className="text-church-gold text-xl" />
                            <h3 className="text-2xl font-serif font-bold">Upcoming Special Events</h3>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {upcomingEvents.map((event, index) => (
                                <div
                                    key={event.title}
                                    className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10 hover:border-church-gold/30 transition-all hover:bg-white/10"
                                >
                                    <h4 className="font-serif font-semibold text-white text-lg">
                                        {event.title}
                                    </h4>
                                    <p className="text-church-gold text-sm font-medium mt-1">
                                        {event.date}
                                    </p>
                                    <p className="text-white/60 text-sm mt-2 leading-relaxed">
                                        {event.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Location info */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="mt-8 text-center text-church-blue/60 text-sm"
                >
                    <FaMapMarkerAlt className="inline mr-2 text-church-gold" />
                    No. 3 Church Street, Ibolaji, Port Harcourt, Rivers State
                </motion.div>
            </div>
        </section>
    )
}

export default Events
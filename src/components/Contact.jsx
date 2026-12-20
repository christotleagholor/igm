import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
    FaMapMarkerAlt,
    FaPhone,
    FaEnvelope,
    FaWhatsapp,
    FaClock,
    FaFacebook,
    FaInstagram,
    FaYoutube,
    FaTwitter,
    FaArrowRight,
} from 'react-icons/fa'

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    })
    const [isSubmitted, setIsSubmitted] = useState(false)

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

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        // In a real app, you'd send this to a backend
        console.log('Form submitted:', formData)
        setIsSubmitted(true)
        setTimeout(() => setIsSubmitted(false), 4000)
        setFormData({ name: '', email: '', message: '' })
    }    

    const contactInfo = [
        {
            icon: FaMapMarkerAlt,
            label: 'Address',
            value: 'No. 7 Iboloji housing Estate Road, Rumuigbo, Opposit MCC, Port Harcourt Rivers State, Nigeria',
            link: 'https://maps.google.com/?q=No.+3+Church+Street+Ibolaji+Port+Harcourt',
        },
        {
            icon: FaPhone,
            label: 'Phone',
            value: '07070043359',
            link: 'tel:07070043359',
        },
        {
            icon: FaWhatsapp,
            label: 'Prayer',
            value: '08036638190',
            link: 'tel:08036638190',
        },
        {
            icon: FaEnvelope,
            label: 'Email',
            value: 'inspirationgraceministryph@gmail.com',
            link: 'mailto:inspirationgraceministryph@gmail.com',
        },
        {
            icon: FaClock,
            label: 'Service Hours',
            value: 'Wed - Counselling - 9:00 AM • Sun - Service - 4:00 PM',
            link: null,
        },
    ]

    const socialLinks = [
        { icon: FaFacebook, label: 'Facebook', href: 'https://www.facebook.com/inspirationgraceministry/' },
        { icon: FaInstagram, label: 'Instagram', href: '#' },
        { icon: FaYoutube, label: 'YouTube', href: '#' },
        { icon: FaTwitter, label: 'Twitter', href: '#' },
    ]

    return (
        <section
            id="contact"
            className="section-padding bg-church-cream relative overflow-hidden"
        >
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-church-blue/5 to-transparent" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-church-gold/5 rounded-full blur-3xl" />

            <div className="container-custom relative z-10">
                <div className="fade-in-section text-center mb-16">
                    <span className="text-church-gold font-semibold text-sm uppercase tracking-widest">Get in Touch</span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-church-blue mt-2">
                        Contact Us
                    </h2>
                    <div className="gold-accent mt-4" />
                    <p className="mt-6 text-church-blue/70 max-w-2xl mx-auto">
                        We\'d love to hear from you! Reach out for prayers, inquiries, or
                        to connect with our church family.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* Left - Contact Info */}
                    <div className="space-y-6">
                        {/* Pastor info */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="bg-church-blue rounded-2xl p-6 text-white"
                        >
                            <h3 className="font-serif text-xl font-bold text-church-gold">
                                Senior Pastor
                            </h3>
                            <p className="text-lg font-semibold mt-1">Apostle Dr. Canice Okere</p>
                            <p className="text-white/60 text-sm mt-1">Leading with grace and apostolic vision</p>
                        </motion.div>

                        {/* Contact cards */}
                        <div className="space-y-3">
                            {contactInfo.map((item, index) => (
                                <motion.div
                                    key={item.label}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.06 }}
                                    className="bg-white rounded-xl p-4 shadow-sm border border-church-gold/10 flex items-center gap-4 hover:shadow-md transition-all group"
                                >
                                    <div className="w-10 h-10 rounded-lg bg-church-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-church-gold/20 transition-all">
                                        <item.icon className="text-church-gold text-sm" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs text-church-blue/50 font-medium">{item.label}</p>
                                        {item.link ? (
                                            <a
                                                href={item.link}
                                                target={item.link.startsWith('http') ? '_blank' : undefined}
                                                rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                                                className="text-church-blue hover:text-church-gold transition-colors text-sm font-medium truncate block"
                                            >
                                                {item.value}
                                            </a>
                                        ) : (
                                            <p className="text-church-blue text-sm font-medium">{item.value}</p>
                                        )}
                                    </div>
                                    {item.link && (
                                        <FaArrowRight className="text-church-gold/30 group-hover:text-church-gold transition-colors text-xs" />
                                    )}
                                </motion.div>
                            ))}
                        </div>

                        {/* Social links */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="flex items-center gap-3 pt-2"
                        >
                            <span className="text-sm text-church-blue/50 font-medium">Follow us:</span>
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-full bg-church-blue/5 hover:bg-church-gold/20 border border-church-gold/20 hover:border-church-gold/60 flex items-center justify-center text-church-blue/60 hover:text-church-gold transition-all duration-300"
                                    aria-label={social.label}
                                >
                                    <social.icon className="text-sm" />
                                </a>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right - Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-white rounded-2xl p-6 md:p-8 shadow-xl border border-church-gold/10"
                    >
                        <h3 className="text-xl font-serif font-bold text-church-blue mb-6">
                            Send Us a Message
                        </h3>

                        {isSubmitted ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-green-50 border border-green-200 rounded-xl p-6 text-center"
                            >
                                <div className="text-4xl mb-3">✅</div>
                                <h4 className="font-semibold text-green-700">Message Sent!</h4>
                                <p className="text-green-600/70 text-sm mt-1">
                                    Thank you for reaching out. We\'ll get back to you soon.
                                </p>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-church-blue/70 mb-1">
                                        Your Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-church-gold/20 focus:border-church-gold focus:ring-2 focus:ring-church-gold/20 outline-none transition-all bg-church-cream/50"
                                        placeholder="John Doe"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-church-blue/70 mb-1">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-church-gold/20 focus:border-church-gold focus:ring-2 focus:ring-church-gold/20 outline-none transition-all bg-church-cream/50"
                                        placeholder="you@example.com"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-church-blue/70 mb-1">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows="4"
                                        className="w-full px-4 py-3 rounded-xl border border-church-gold/20 focus:border-church-gold focus:ring-2 focus:ring-church-gold/20 outline-none transition-all bg-church-cream/50 resize-none"
                                        placeholder="Your prayer request, question, or message..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full btn-primary justify-center text-base py-3.5"
                                >
                                    Send Message
                                    <FaArrowRight className="text-sm" />
                                </button>

                                <p className="text-xs text-church-blue/40 text-center mt-2">
                                    We\'ll respond within 24-48 hours. God bless you!
                                </p>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default Contact
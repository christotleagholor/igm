import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FaBars, FaTimes, FaPhone, FaEnvelope, FaChevronDown 
} from 'react-icons/fa'

// ✅ Import your logo here – adjust the path if needed
import logo from '../assets/logo2.png'  

const Navbar = ({ openModal }) => {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [activeSection, setActiveSection] = useState('home')
    const [dropdownOpen, setDropdownOpen] = useState(false)

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Services', href: '#services' },
        { name: 'Events', href: '#events' },
        { name: 'New Site', href: '#new-site' },
        { name: 'Contact', href: '#contact' },
    ]

    const externalLinks = [
        { name: '📖 Bookshop', key: 'Bookshop' },
        { name: '🛍️ Store', key: 'Store' },
        { name: '✝️ Deliverance Academy', key: 'Deliverance Academy' },
        { name: '🏕️ Retreat Center', key: 'Retreat Center' },
    ]

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)

            const sections = navLinks.map(link => link.href.substring(1))
            const scrollPos = window.scrollY + 120

            for (const section of sections) {
                const el = document.getElementById(section)
                if (el) {
                    const top = el.offsetTop
                    const height = el.offsetHeight
                    if (scrollPos >= top && scrollPos < top + height) {
                        setActiveSection(section)
                        break
                    }
                }
            }
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const handleNavClick = (e, href) => {
        e.preventDefault()
        setIsOpen(false)
        setDropdownOpen(false)
        const target = document.querySelector(href)
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
    }

    const handleExternalClick = (name) => {
        setIsOpen(false)
        setDropdownOpen(false)
        openModal(name)
    }

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownOpen && !e.target.closest('.dropdown-container')) {
                setDropdownOpen(false)
            }
        }
        document.addEventListener('click', handleClickOutside)
        return () => document.removeEventListener('click', handleClickOutside)
    }, [dropdownOpen])

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
                scrolled
                    ? 'bg-church-blue/95 backdrop-blur-lg shadow-2xl py-2'
                    : 'bg-transparent py-4'
            }`}
        >
            <div className="container-custom flex items-center justify-between">
                {/* Logo with image */}
                <a
                    href="#home"
                    onClick={(e) => handleNavClick(e, '#home')}
                    className="flex items-center gap-3 group"
                >
                    <div className="w-12 h-12 rounded-full bg-church-gold/20 flex items-center justify-center border-2 border-church-gold/50 group-hover:border-church-gold transition-all overflow-hidden">
                        <img 
                            src={logo} 
                            alt="IGM Logo" 
                            className="w-full h-full object-cover p-1" // p-1 gives a nice margin inside the border
                        />
                    </div>
                    <div className="hidden sm:block">
                        <h1 className="font-serif text-lg md:text-xl font-bold text-white leading-tight">
                            IGM
                        </h1>
                        <p className="text-xs text-church-gold/80 font-medium tracking-wider">
                            Inspiration Grace Ministry
                        </p>
                    </div>
                </a>

                {/* Desktop Nav (unchanged) */}
                <div className="hidden lg:flex items-center gap-1">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={(e) => handleNavClick(e, link.href)}
                            className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 relative ${
                                activeSection === link.href.substring(1)
                                    ? 'text-church-gold'
                                    : 'text-white/80 hover:text-white'
                            }`}
                        >
                            {link.name}
                            {activeSection === link.href.substring(1) && (
                                <motion.span
                                    layoutId="activeNav"
                                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-church-gold rounded-full"
                                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                />
                            )}
                        </a>
                    ))}

                    {/* "Coming Soon" Dropdown */}
                    <div className="relative dropdown-container ml-1">
                        <button
                            onClick={() => setDropdownOpen(!dropdownOpen)}
                            className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 flex items-center gap-1 ${
                                dropdownOpen
                                    ? 'text-church-gold bg-church-gold/10'
                                    : 'text-white/70 hover:text-white hover:bg-white/5'
                            }`}
                        >
                            More
                            <FaChevronDown
                                className={`text-xs transition-transform duration-300 ${
                                    dropdownOpen ? 'rotate-180' : ''
                                }`}
                            />
                        </button>

                        <AnimatePresence>
                            {dropdownOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute right-0 mt-2 w-56 bg-church-blue/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl py-2 z-50"
                                >
                                    {externalLinks.map((link) => (
                                        <button
                                            key={link.key}
                                            onClick={() => handleExternalClick(link.key)}
                                            className="block w-full text-left px-4 py-2.5 text-sm text-white/80 hover:text-church-gold hover:bg-white/5 transition-colors"
                                        >
                                            {link.name}
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Mobile toggle */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="lg:hidden text-white text-2xl p-2 hover:text-church-gold transition-colors"
                    aria-label="Toggle menu"
                >
                    {isOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>

            {/* Mobile Menu (unchanged) */}
            <motion.div
                initial={false}
                animate={isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="lg:hidden overflow-hidden bg-church-blue/98 backdrop-blur-xl border-t border-white/10"
            >
                <div className="container-custom py-6 space-y-1">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={(e) => handleNavClick(e, link.href)}
                            className={`block px-4 py-3 rounded-lg text-base font-medium transition-all ${
                                activeSection === link.href.substring(1)
                                    ? 'text-church-gold bg-church-gold/10'
                                    : 'text-white/80 hover:text-white hover:bg-white/5'
                            }`}
                        >
                            {link.name}
                        </a>
                    ))}

                    <div className="pt-4 mt-4 border-t border-white/10">
                        <p className="text-xs text-white/50 uppercase tracking-wider font-semibold mb-3">
                            More
                        </p>
                        {externalLinks.map((link) => (
                            <button
                                key={link.key}
                                onClick={() => handleExternalClick(link.key)}
                                className="block w-full text-left px-4 py-3 rounded-lg text-white/70 hover:text-church-gold hover:bg-white/5 transition-all"
                            >
                                {link.name}
                            </button>
                        ))}
                    </div>

                    <div className="pt-4 mt-4 border-t border-white/10 space-y-2">
                        <a href="tel:08036638190" className="flex items-center gap-3 text-white/60 hover:text-church-gold text-sm transition-colors">
                            <FaPhone className="text-church-gold" /> 0803 663 8190
                        </a>
                        <a href="mailto:inspirationgraceministry@gmail.com" className="flex items-center gap-3 text-white/60 hover:text-church-gold text-sm transition-colors">
                            <FaEnvelope className="text-church-gold" /> inspirationgraceministryph@gmail.com
                        </a>
                    </div>
                </div>
            </motion.div>
        </nav>
    )
}

export default Navbar
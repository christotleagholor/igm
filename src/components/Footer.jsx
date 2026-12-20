import React from 'react'
import { FaChurch, FaHeart, FaCross, FaArrowUp } from 'react-icons/fa'
import logo from '../assets/logo2.png'  

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const year = new Date().getFullYear()

    return (
        <footer className="bg-church-blue-dark text-white/70 relative overflow-hidden">
            {/* Gold top border */}
            <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-church-gold/50 to-transparent" />

            <div className="container-custom py-12">
                <div className="grid md:grid-cols-3 gap-8">
                    {/* Brand */}
                    <div>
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
                        <p className="text-sm text-white/50 max-w-xs leading-relaxed">
                            A Pentecostal church devoted to worship, healing, deliverance and transformation
                            through the power of the Holy Spirit.
                        </p>
                        <div className="flex items-center gap-2 mt-4 text-xs text-white/40">
                            <FaHeart className="text-church-gold/60" />
                            <span>Founded on God\'s love</span>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                            Quick Links
                        </h4>
                        <ul className="space-y-2 text-sm">
                            {['Home', 'About', 'Services', 'Events', 'Contact'].map((item) => (
                                <li key={item}>
                                    <a
                                        href={`#${item.toLowerCase().replace(/\s/g, '-')}`}
                                        onClick={(e) => {
                                            e.preventDefault()
                                            const target = document.querySelector(`#${item.toLowerCase().replace(/\s/g, '-')}`)
                                            if (target) target.scrollIntoView({ behavior: 'smooth' })
                                        }}
                                        className="hover:text-church-gold transition-colors duration-300"
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Visit & CTA */}
                    <div>
                        <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                            Visit Us
                        </h4>
                        <p className="text-sm text-white/50 leading-relaxed">
                            No. 7 Iboloji housing Estate Road,<br />
                            Rumuigbo, Opposit MCC,<br />
                            Port Harcourt, Rivers State,<br />
                            Nigeria
                        </p>
                        <div className="mt-4 flex flex-col gap-1 text-sm">
                            <a href="tel:08036638190" className="hover:text-church-gold transition-colors">
                                📞 07070043359, 09058609746
                            </a>
                            <a href="mailto:inspirationgraceministry@gmail.com" className="hover:text-church-gold transition-colors">
                                ✉️ inspirationgraceministryph@gmail.com
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
                    <p>
                        © {year} Inspiration Grace Ministry. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <span>Built with <FaHeart className="inline text-church-gold/60" /> for His glory</span>
                        <button
                            onClick={scrollToTop}
                            className="flex items-center gap-1 text-white/40 hover:text-church-gold transition-colors"
                        >
                            <FaArrowUp className="text-xs" />
                            <span>Back to top</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Decorative cross at bottom */}
            <div className="absolute -bottom-8 -right-8 text-church-gold/5 text-8xl">
                <FaCross />
            </div>
        </footer>
    )
}

export default Footer
import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
    FaTimes, FaCross, FaClock, FaPray, FaHands, 
    FaExternalLinkAlt, FaShoppingBag 
} from 'react-icons/fa'

const OpeningSoonModal = ({ title, onClose }) => {
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose()
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [onClose])

    // Background click to close
    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) onClose()
    }

    // ✅ Live items: Store + Deliverance Academy
    const isStoreLive = title.includes('Store')
    const isDeliveranceLive = title.includes('Deliverance')
    const isLive = isStoreLive || isDeliveranceLive

    const getIcon = () => {
        if (title.includes('Bookshop')) return '📖'
        if (title.includes('Store')) return '🛍️'
        if (title.includes('Deliverance')) return '✝️'
        if (title.includes('Retreat')) return '🏕️'
        return '✨'
    }

    const getMessage = () => {
        if (title.includes('Bookshop')) {
            return 'Our online bookshop is being stocked with spirit-filled resources. We\'ll notify you when it\'s ready!'
        }
        if (title.includes('Store')) {
            return 'Welcome to the IGM Store! Discover spirit-filled merchandise, foreign perfumes, ministry resources, and more. Click below to explore and shop with us today.'
        }
        if (title.includes('Deliverance')) {
            return 'The Deliverance Academy is now live! Equip yourself with spiritual authority, deepen your understanding of deliverance ministry, and register today to begin your journey.'
        }
        if (title.includes('Retreat')) {
            return 'Our retreat center at the new permanent site is under development. A place of rest, prayer, and encounter awaits!'
        }
        return 'We\'re working hard to bring this to you. Please check back soon!'
    }

    const getStoreUrl = () => {
        return '#'
    }

    const getDeliveranceAcademyUrl = () => {
        return 'https://igmsod.com/'
    }

    const handleStoreClick = () => {
        window.open(getStoreUrl(), '_blank', 'noopener,noreferrer')
        onClose()
    }

    const handleDeliveranceClick = () => {
        window.open(getDeliveranceAcademyUrl(), '_blank', 'noopener,noreferrer')
        onClose()
    }

    // Title shown in the modal
    const getDisplayTitle = () => {
        if (isStoreLive) return 'IGM Store is Now Open!'
        if (isDeliveranceLive) return 'Deliverance Academy is Now Live!'
        return title
    }

    // Badge label
    const getLiveBadge = () => {
        if (isStoreLive) return 'LIVE NOW'
        if (isDeliveranceLive) return 'LIVE NOW'
        return ''
    }

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
                onClick={handleBackdropClick}
            >
                <motion.div
                    initial={{ scale: 0.8, y: 30, opacity: 0 }}
                    animate={{ scale: 1, y: 0, opacity: 1 }}
                    exit={{ scale: 0.8, y: 30, opacity: 0 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    className="relative bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl overflow-hidden"
                >
                    {/* Decorative gold top bar */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-church-gold/20 via-church-gold to-church-gold/20" />

                    {/* Close button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-church-blue/30 hover:text-church-blue/70 transition-colors text-xl"
                        aria-label="Close modal"
                    >
                        <FaTimes />
                    </button>

                    <div className="text-center">
                        {/* Icon */}
                        <div className="text-6xl mb-4 animate-bounce">
                            {getIcon()}
                        </div>

                        {/* Title */}
                        <h3 className="text-2xl font-serif font-bold text-church-blue">
                            {getDisplayTitle()}
                        </h3>

                        {/* Gold divider */}
                        <div className="w-16 h-0.5 bg-church-gold mx-auto my-4" />

                        {/* Live badge for live items */}
                        {isLive && (
                            <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                {getLiveBadge()}
                            </div>
                        )}

                        {/* Message */}
                        <p className="text-church-blue/70 text-sm leading-relaxed">
                            {getMessage()}
                        </p>

                        {/* Prayer hands icon (only for coming soon items) */}
                        {!isLive && (
                            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-church-gold/60">
                                <FaPray />
                                <span>May the Lord continue to bless you</span>
                                <FaHands />
                            </div>
                        )}

                        {/* Feature highlights for Store */}
                        {isStoreLive && (
                            <div className="mt-5 grid grid-cols-3 gap-2 text-xs">
                                <div className="bg-church-cream/60 rounded-lg py-2 px-1">
                                    <div className="text-lg">👕</div>
                                    <p className="text-church-blue/70 font-medium mt-1">Merch</p>
                                </div>
                                <div className="bg-church-cream/60 rounded-lg py-2 px-1">
                                    <div className="text-lg">🌸</div>
                                    <p className="text-church-blue/70 font-medium mt-1">Perfumes</p>
                                </div>
                                <div className="bg-church-cream/60 rounded-lg py-2 px-1">
                                    <div className="text-lg">📚</div>
                                    <p className="text-church-blue/70 font-medium mt-1">Resources</p>
                                </div>
                            </div>
                        )}

                        {/* Feature highlights for Deliverance Academy */}
                        {isDeliveranceLive && (
                            <div className="mt-5 grid grid-cols-3 gap-2 text-xs">
                                <div className="bg-church-cream/60 rounded-lg py-2 px-1">
                                    <div className="text-lg">✝️</div>
                                    <p className="text-church-blue/70 font-medium mt-1">Deliverance</p>
                                </div>
                                <div className="bg-church-cream/60 rounded-lg py-2 px-1">
                                    <div className="text-lg">📖</div>
                                    <p className="text-church-blue/70 font-medium mt-1">Training</p>
                                </div>
                                <div className="bg-church-cream/60 rounded-lg py-2 px-1">
                                    <div className="text-lg">🙏</div>
                                    <p className="text-church-blue/70 font-medium mt-1">Equipping</p>
                                </div>
                            </div>
                        )}

                        {/* CTA button — changes based on live status */}
                        {isStoreLive && (
                            <button
                                onClick={handleStoreClick}
                                className="mt-6 inline-flex items-center gap-2 px-8 py-3 bg-church-gold text-white font-semibold rounded-full hover:bg-church-gold-dark transition-all duration-300 shadow-lg hover:shadow-church-gold/30 text-sm group"
                            >
                                <FaShoppingBag className="text-xs" />
                                Visit the Store
                                <FaExternalLinkAlt className="text-xs group-hover:translate-x-1 transition-transform" />
                            </button>
                        )}

                        {isDeliveranceLive && (
                            <button
                                onClick={handleDeliveranceClick}
                                className="mt-6 inline-flex items-center gap-2 px-8 py-3 bg-church-gold text-white font-semibold rounded-full hover:bg-church-gold-dark transition-all duration-300 shadow-lg hover:shadow-church-gold/30 text-sm group"
                            >
                                ✝️ Register Today
                                <FaExternalLinkAlt className="text-xs group-hover:translate-x-1 transition-transform" />
                            </button>
                        )}

                        {!isLive && (
                            <button
                                onClick={onClose}
                                className="mt-6 px-8 py-2.5 bg-church-gold text-white font-semibold rounded-full hover:bg-church-gold-dark transition-all duration-300 shadow-lg hover:shadow-church-gold/30 text-sm"
                            >
                                Got it, thanks!
                            </button>
                        )}

                        {/* Cross watermark */}
                        <div className="absolute -bottom-8 -right-8 text-church-gold/5 text-7xl">
                            <FaCross />
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    )
}

export default OpeningSoonModal
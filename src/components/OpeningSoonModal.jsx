import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes, FaCross, FaClock, FaPray, FaHands } from 'react-icons/fa'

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
            return 'The IGM store will feature merchandise, foreign perfume, ministry resources, and more. Stay tuned for the grand opening!'
        }
        if (title.includes('Deliverance')) {
            return 'The Deliverance Academy is being prepared to equip believers with spiritual authority. Classes will begin soon!'
        }
        if (title.includes('Retreat')) {
            return 'Our retreat center at the new permanent site is under development. A place of rest, prayer, and encounter awaits!'
        }
        return 'We\'re working hard to bring this to you. Please check back soon!'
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
                            {title}
                        </h3>

                        {/* Gold divider */}
                        <div className="w-16 h-0.5 bg-church-gold mx-auto my-4" />

                        {/* Message */}
                        <p className="text-church-blue/70 text-sm leading-relaxed">
                            {getMessage()}
                        </p>

                        {/* Prayer hands icon */}
                        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-church-gold/60">
                            <FaPray />
                            <span>We\'re praying for this ministry</span>
                            <FaHands />
                        </div>

                        {/* CTA button */}
                        <button
                            onClick={onClose}
                            className="mt-6 px-8 py-2.5 bg-church-gold text-white font-semibold rounded-full hover:bg-church-gold-dark transition-all duration-300 shadow-lg hover:shadow-church-gold/30 text-sm"
                        >
                            Got it, thanks!
                        </button>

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
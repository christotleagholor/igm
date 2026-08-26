import React, { useState, useEffect, lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Events from './components/Events'
import NewSite from './components/NewSite'
import Contact from './components/Contact'
import Footer from './components/Footer'
import OpeningSoonModal from './components/OpeningSoonModal'
import { motion, AnimatePresence } from 'framer-motion'

// Lazy load heavy sections
// const About = lazy(() => import('./components/About'))
// const Services = lazy(() => import('./components/Services'))
// const Events = lazy(() => import('./components/Events'))
// const NewSite = lazy(() => import('./components/NewSite'))
// const Contact = lazy(() => import('./components/Contact'))

function App() {
    const [modalOpen, setModalOpen] = useState(false)
    const [modalTitle, setModalTitle] = useState('')
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        // Simulate loading
        const timer = setTimeout(() => setIsLoading(false), 800)
        return () => clearTimeout(timer)
    }, [])

    const openModal = (title) => {
        setModalTitle(title)
        setModalOpen(true)
        document.body.style.overflow = 'hidden'
    }

    const closeModal = () => {
        setModalOpen(false)
        document.body.style.overflow = 'auto'
    }

    if (isLoading) {
        return (
            <div className="min-h-screen bg-church-blue flex items-center justify-center">
                <div className="text-center">
                    <div className="w-20 h-20 border-4 border-church-gold border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
                    <p className="text-church-gold font-serif text-xl">Loading IGM ...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-church-cream">
            <Navbar openModal={openModal} />

            <main>
                <Hero />
                <About />
                <Services openModal={openModal} />
                <Events />
                <NewSite />
                <Contact />
            </main>

            <Footer />

            <AnimatePresence>
                {modalOpen && (
                    <OpeningSoonModal
                        title={modalTitle}
                        onClose={closeModal}
                    />
                )}
            </AnimatePresence>
        </div>
    )
}

export default App
import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import './HeroSection.css';

// Default image to display while loading
const DEFAULT_IMAGE = '/assets/default-background.png';

// Quotes moved outside component to avoid recreation on every render
const QUOTES = [
    "Simplicity is the ultimate sophistication. – Leonardo da Vinci",
    "Code is like humor. When you have to explain it, it's bad. – Cory House",
    "Design is not just what it looks like and feels like. Design is how it works. – Steve Jobs",
    "Stay hungry, stay foolish. – Steve Jobs",
    "The best way to predict the future is to invent it. – Alan Kay",
];

const HeroSection = () => {
    const [currentBackground, setCurrentBackground] = useState(DEFAULT_IMAGE);
    const [nextBackground, setNextBackground] = useState(null);
    const [isFading, setIsFading] = useState(false);
    const [photographer, setPhotographer] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Get a random quote on mount using useMemo
    const dailyQuote = useMemo(() => {
        const randomIndex = Math.floor(Math.random() * QUOTES.length);
        return QUOTES[randomIndex];
    }, []);

    // Animation variants for the elements
    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
    };

    // Fetch a random image from the Unsplash API
    useEffect(() => {
        const fetchRandomImage = async () => {
            setLoading(true);
            setError(null);

            try {
                const collectionId = '81RGUV5W_Uo';
                const accessKey = process.env.REACT_APP_UNSPLASH_ACCESS_KEY;

                if (!accessKey) {
                    throw new Error('Unsplash API key not configured');
                }

                const response = await axios.get('https://api.unsplash.com/photos/random', {
                    params: {
                        collections: collectionId,
                        client_id: accessKey,
                        w: 2560,
                        q: 100,
                    },
                });

                // Use full size (highest quality) instead of regular
                const imageUrl = response.data.urls.full;
                const img = new Image();
                img.src = imageUrl;
                img.onload = () => {
                    setIsFading(true);
                    setNextBackground(imageUrl);
                    setPhotographer({
                        name: response.data.user.name,
                        username: response.data.user.username,
                        profileUrl: response.data.user.links.html,
                    });
                    setLoading(false);
                };
                img.onerror = () => {
                    setError('Failed to load background image.');
                    setCurrentBackground(DEFAULT_IMAGE);
                    setLoading(false);
                };
            } catch (err) {
                setError('Failed to fetch background image.');
                setCurrentBackground(DEFAULT_IMAGE);
                setPhotographer(null);
                setLoading(false);
            }
        };

        fetchRandomImage();
    }, []);

    // Handle fade transition completion
    const handleFadeComplete = () => {
        setCurrentBackground(nextBackground);
        setNextBackground(null);
        setIsFading(false);
    };

    return (
        <main className="hero-container" role="main" aria-label="Hero section">
            <div className="hero-background">
                {/* Background layers with accessibility */}
                {loading ? (
                    <div className="loading" role="status" aria-live="polite">
                        <div className="loading-spinner" aria-hidden="true"></div>
                        <span>Loading...</span>
                    </div>
                ) : (
                    <>
                        <div
                            className="background-layer"
                            style={{ backgroundImage: `url(${currentBackground})`, opacity: isFading ? 0 : 1 }}
                            role="img"
                            aria-label={photographer ? `Photo by ${photographer.name}` : 'Background image'}
                        />
                        {nextBackground && (
                            <div
                                className="background-layer"
                                style={{ backgroundImage: `url(${nextBackground})`, opacity: isFading ? 1 : 0 }}
                                onTransitionEnd={handleFadeComplete}
                                role="img"
                                aria-label={photographer ? `Photo by ${photographer.name}` : 'Background image'}
                            />
                        )}
                    </>
                )}

                {/* Gradient Overlay */}
                <div className="gradient-overlay" aria-hidden="true" />

                {/* Error notification */}
                {error && (
                    <div className="error-notification" role="alert" aria-live="assertive">
                        {error}
                    </div>
                )}

                {/* Tagline Container */}
                <header className="tagline-container">
                    <motion.p
                        className="tagline-left"
                        initial="hidden"
                        animate="visible"
                        variants={fadeInUp}
                        transition={{ delay: 0.2 }}
                    >
                        Tommy SZE.
                    </motion.p>
                    <motion.p
                        className="tagline-right"
                        initial="hidden"
                        animate="visible"
                        variants={fadeInUp}
                        transition={{ delay: 0.2 }}
                    >
                        Crafting Seamless Digital Experiences.
                    </motion.p>
                </header>

                {/* Main Content */}
                <section className="hero-content" aria-labelledby="hero-heading">
                    <motion.p
                        className="daily-quote"
                        initial="hidden"
                        animate="visible"
                        variants={fadeInUp}
                        transition={{ delay: 0.8 }}
                        aria-label="Quote of the day"
                    >
                        {dailyQuote}
                    </motion.p>

                    <motion.h1
                        id="hero-heading"
                        initial="hidden"
                        animate="visible"
                        variants={fadeInUp}
                        transition={{ delay: 0.4 }}
                    >
                        Create your digital reality.
                    </motion.h1>
                    <motion.p
                        initial="hidden"
                        animate="visible"
                        variants={fadeInUp}
                        transition={{ delay: 0.6 }}
                    >
                        From nothing to everything, let's bring your vision to life.
                    </motion.p>
                </section>

                {/* Footer */}
                <footer className="hero-footer">
                    <nav className="brand footer-links" aria-label="Social media links">
                        Tomy. Hong Kong <span aria-label="Hong Kong flag">🇭🇰</span> /{' '}
                        <a 
                            href="https://www.instagram.com/icedmilkteahk/" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            aria-label="Follow on Instagram"
                        >
                            Instagram
                        </a>
                        <span className="dot" aria-hidden="true">•</span>
                        <a 
                            href="https://www.threads.net/@icedmilkteahk" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            aria-label="Follow on Threads"
                        >
                            Threads
                        </a>
                        <span className="dot" aria-hidden="true">•</span>
                        <a 
                            href="https://x.com/tommyswf" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            aria-label="Follow on X"
                        >
                            X.com
                        </a>
                    </nav>
                    <div className="footer-links">
                        {photographer && (
                            <span className="photographer-credit">
                                Photo by{' '}
                                <a 
                                    href={`${photographer.profileUrl}?utm_source=tomy_hk&utm_medium=referral`} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                >
                                    {photographer.name}
                                </a>{' '}
                                on{' '}
                                <a 
                                    href="https://unsplash.com?utm_source=tomy_hk&utm_medium=referral" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                >
                                    Unsplash
                                </a>
                            </span>
                        )}
                    </div>
                </footer>
            </div>
        </main>
    );
};

export default HeroSection;

'use client';

import { useState, useEffect } from 'react';
import { useTheme } from './ThemeProvider';

export default function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);

            const sections = ['hero', 'jalur-masuk', 'tokoh', 'gerakan', 'peninggalan', 'sumber'];
            const scrollPosition = window.scrollY + 100;

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { id: 'hero', label: 'Beranda' },
        { id: 'jalur-masuk', label: 'Jalur Masuk' },
        { id: 'tokoh', label: 'Tokoh' },
        { id: 'gerakan', label: 'Gerakan' },
        { id: 'peninggalan', label: 'Peninggalan' },
        { id: 'sumber', label: 'Sumber' },
    ];

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                ? 'bg-[var(--card-bg)] shadow-lg backdrop-blur-sm'
                : 'bg-black/20 backdrop-blur-md'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <button
                        onClick={() => scrollToSection('hero')}
                        className={`flex items-center gap-2 font-heading text-xl font-bold transition-colors ${isScrolled
                            ? 'text-[var(--primary)] hover:text-[var(--accent)]'
                            : 'text-white hover:text-[var(--accent)]'
                            }`}
                    >
                        <svg
                            className="w-8 h-8"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                        </svg>
                        <span className={isScrolled ? 'block' : 'hidden sm:block'}>
                            Islam di Eropa
                        </span>
                    </button>

                    <div className="hidden md:flex items-center gap-1">
                        {navItems.slice(1, -1).map((item) => (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className={`px-4 py-2 rounded-lg font-body text-sm font-medium transition-all duration-300 ${activeSection === item.id
                                    ? isScrolled
                                        ? 'text-[var(--accent)] bg-[var(--primary)]/10'
                                        : 'text-[var(--accent)] bg-white/20'
                                    : isScrolled
                                        ? 'text-[var(--foreground)] hover:text-[var(--primary)] hover:bg-[var(--primary)]/5'
                                        : 'text-white/90 hover:text-white hover:bg-white/10'
                                    }`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>

                    <button
                        onClick={toggleTheme}
                        className={`p-2 rounded-lg transition-colors ${isScrolled
                            ? 'bg-[var(--primary)]/10 hover:bg-[var(--primary)]/20'
                            : 'bg-white/20 hover:bg-white/30'
                            }`}
                        aria-label="Toggle theme"
                    >
                        {theme === 'light' ? (
                            <svg
                                className={`w-5 h-5 ${isScrolled ? 'text-[var(--primary)]' : 'text-white'}`}
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                                />
                            </svg>
                        ) : (
                            <svg
                                className={`w-5 h-5 ${isScrolled ? 'text-[var(--accent)]' : 'text-white'}`}
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                                />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[var(--card-bg)] border-t border-[var(--primary)]/20 shadow-lg">
                <div className="flex justify-around items-center h-16 px-2">
                    {navItems.slice(1, -1).map((item) => (
                        <button
                            key={item.id}
                            onClick={() => scrollToSection(item.id)}
                            className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all duration-300 ${activeSection === item.id
                                ? 'text-[var(--accent)]'
                                : 'text-[var(--foreground)]/60'
                                }`}
                        >
                            <div className={`w-1.5 h-1.5 rounded-full transition-all ${activeSection === item.id ? 'bg-[var(--accent)]' : 'bg-transparent'
                                }`} />
                            <span className="text-xs font-body font-medium">{item.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </nav>
    );
}

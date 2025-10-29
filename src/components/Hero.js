'use client';

export default function Hero() {
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
            <div
                className="absolute inset-0 z-0"
                style={{
                    background: 'linear-gradient(135deg, #146356 0%, #CBA135 100%)',
                }}
            >
                <div className="absolute inset-0 opacity-10">
                    <div
                        className="w-full h-full"
                        style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                        }}
                    />
                </div>
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 md:px-12 text-center pt-16 sm:pt-0">
                <div className="animate-fadeIn">
                    <h1 className="font-heading text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight px-2">
                        Perkembangan Islam di<br className="hidden xs:block" />
                        <span className="xs:inline"> </span>
                        <span className="text-[#F8F6F1]">Spanyol & Perancis</span>
                    </h1>

                    <p className="font-body text-base sm:text-lg md:text-xl lg:text-2xl text-[#F8F6F1]/90 max-w-3xl mx-auto mb-6 sm:mb-8 leading-relaxed animate-slideUp delay-200 px-2">
                        Menelusuri jejak peradaban Islam di Eropa Barat: Dari penaklukan Andalusia hingga pertukaran ilmu pengetahuan yang membentuk sejarah.
                    </p>

                    <div className="flex items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-12 animate-slideUp delay-300">
                        <div className="h-px w-12 sm:w-16 md:w-24 bg-[#F8F6F1]/40"></div>
                        <div className="w-2 h-2 sm:w-3 sm:h-3 rotate-45 border-2 border-[#F8F6F1]/60"></div>
                        <div className="h-px w-12 sm:w-16 md:w-24 bg-[#F8F6F1]/40"></div>
                    </div>

                    <button
                        onClick={() => scrollToSection('jalur-masuk')}
                        className="inline-block font-body px-6 sm:px-8 py-3 sm:py-4 bg-white text-[#146356] rounded-full font-semibold text-base sm:text-lg hover:bg-[#F8F6F1] transition-all duration-300 transform hover:scale-105 shadow-lg animate-slideUp delay-400"
                    >
                        Mulai Penjelajahan
                    </button>
                </div>

                <div className="hidden sm:block absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                    <svg
                        className="w-6 h-6 text-white/70"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                    </svg>
                </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 z-10">
                <svg
                    viewBox="0 0 1440 120"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-auto"
                >
                    <path
                        d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
                        fill="var(--background)"
                    />
                </svg>
            </div>
        </section>
    );
}

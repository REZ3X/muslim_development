'use client';

import { Icons } from './Icons';

export default function Gerakan() {
    const gerakanSpanyol = [
        {
            icon: Icons.Castle,
            title: "Pendirian Kerajaan",
            description: "Mendirikan Kerajaan Islam Bani Umayah di Andalusia yang bertahan selama 8 abad",
            details: ["Pusat pemerintahan di Cordoba", "Sistem administrasi yang maju", "Toleransi antar agama"]
        },
        {
            icon: Icons.Book,
            title: "Ilmu Pengetahuan",
            description: "Mengembangkan pusat-pusat ilmu pengetahuan dan perpustakaan terbesar di Eropa",
            details: ["Perpustakaan Cordoba dengan 400,000 buku", "Universitas dan madrasah", "Penerjemahan karya Yunani dan Romawi"]
        },
        {
            icon: Icons.Art,
            title: "Seni & Arsitektur",
            description: "Membangun mahakarya arsitektur Islam dengan gaya Andalusia yang unik",
            details: ["Istana Alhambra", "Masjid Cordoba", "Menara Giralda"]
        },
        {
            icon: Icons.Scroll,
            title: "Sastra & Bahasa",
            description: "Mengembangkan sastra Arab-Andalusia dan memperkaya bahasa Spanyol",
            details: ["Puisi dan prosa Arab-Andalusia", "Pengaruh kosakata Arab ke Spanyol", "Tradisi manuskrip dan kaligrafi"]
        }
    ];

    const gerakanPerancis = [
        {
            icon: Icons.Handshake,
            title: "Perdagangan",
            description: "Setelah Pertempuran Tours, hubungan berlanjut melalui jalur perdagangan yang aktif",
            details: ["Perdagangan tekstil dan rempah", "Pertukaran teknologi pertanian", "Jalur perdagangan Mediterania"]
        },
        {
            icon: Icons.Science,
            title: "Pertukaran Ilmu",
            description: "Transfer pengetahuan dari dunia Islam ke Eropa melalui Perancis selatan",
            details: ["Ilmu matematika dan astronomi", "Kedokteran dan farmasi", "Filsafat dan logika"]
        },
        {
            icon: Icons.Building,
            title: "Diplomasi",
            description: "Hubungan diplomatik antara kerajaan Islam dan Perancis",
            details: ["Pertukaran duta", "Perjanjian perdagangan", "Dialog antar peradaban"]
        }
    ];

    return (
        <section id="gerakan" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 pattern-bg">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12 sm:mb-16 animate-fadeIn">
                    <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--heading-color)] mb-4">
                        Gerakan & Aktivitas
                    </h2>
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="h-px w-8 sm:w-12 bg-[var(--accent)]"></div>
                        <div className="w-2 h-2 rotate-45 bg-[var(--accent)]"></div>
                        <div className="h-px w-8 sm:w-12 bg-[var(--accent)]"></div>
                    </div>
                    <p className="font-body text-base sm:text-lg text-[var(--foreground)]/80 max-w-2xl mx-auto px-4">
                        Kontribusi dan aktivitas peradaban Islam di Spanyol dan Perancis
                    </p>
                </div>

                <div className="mb-16">
                    <div className="flex items-center gap-3 mb-8 animate-slideInLeft">
                        <Icons.Spain className="w-10 h-10 text-[var(--primary)]" />
                        <h3 className="font-heading text-3xl font-bold text-[var(--heading-color)]">
                            Gerakan di Spanyol
                        </h3>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {gerakanSpanyol.map((gerakan, index) => (
                            <div
                                key={index}
                                className="bg-[var(--card-bg)] rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-slideUp"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="flex items-start gap-4 mb-4">
                                    <gerakan.icon className="w-12 h-12 text-[var(--primary)] flex-shrink-0" />
                                    <div className="flex-1">
                                        <h4 className="font-heading text-2xl font-bold text-[var(--heading-color)] mb-2">
                                            {gerakan.title}
                                        </h4>
                                        <p className="font-body text-[var(--foreground)]/80 leading-relaxed">
                                            {gerakan.description}
                                        </p>
                                    </div>
                                </div>

                                <div className="pl-16 space-y-2">
                                    {gerakan.details.map((detail, idx) => (
                                        <div key={idx} className="flex items-start gap-2">
                                            <p className="font-body text-sm text-[var(--foreground)]/70">
                                                {detail}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] rounded-2xl p-8 text-white animate-fadeIn delay-300">
                        <div className="flex items-start gap-4">
                            <Icons.Sparkles className="w-10 h-10 flex-shrink-0" />
                            <div>
                                <h4 className="font-heading text-2xl font-bold mb-2">
                                    Masa Keemasan Andalusia
                                </h4>
                                <p className="font-body leading-relaxed">
                                    Pada puncaknya (abad ke-10), Cordoba menjadi kota paling maju di Eropa dengan populasi 500,000 jiwa,
                                    dilengkapi pencahayaan jalan, sistem air bersih, dan perpustakaan terbesar di dunia. Cordoba menjadi
                                    pusat pembelajaran yang menarik pelajar dari seluruh Eropa.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <div className="flex items-center gap-3 mb-8 animate-slideInRight">
                        <Icons.France className="w-10 h-10 text-[var(--primary)]" />
                        <h3 className="font-heading text-3xl font-bold text-[var(--heading-color)]">
                            Gerakan di Perancis
                        </h3>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {gerakanPerancis.map((gerakan, index) => (
                            <div
                                key={index}
                                className="bg-[var(--card-bg)] rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-slideUp"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="text-center mb-4">
                                    <div className="flex justify-center mb-3">
                                        <gerakan.icon className="w-12 h-12 text-[var(--primary)]" />
                                    </div>
                                    <h4 className="font-heading text-xl font-bold text-[var(--heading-color)] mb-2">
                                        {gerakan.title}
                                    </h4>
                                    <p className="font-body text-sm text-[var(--foreground)]/80 leading-relaxed">
                                        {gerakan.description}
                                    </p>
                                </div>

                                <div className="space-y-2 pt-4 border-t border-[var(--primary)]/20">
                                    {gerakan.details.map((detail, idx) => (
                                        <div key={idx} className="flex items-start gap-2">
                                            <p className="font-body text-xs text-[var(--foreground)]/70">
                                                {detail}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 p-6 bg-[var(--secondary)]/20 rounded-2xl border-l-4 border-[var(--secondary)] animate-fadeIn delay-400">
                        <div className="flex items-start gap-3">
                            <Icons.FileText className="w-6 h-6 text-[var(--accent)] flex-shrink-0 mt-0.5" />
                            <p className="font-body text-[var(--foreground)]/80 leading-relaxed">
                                <strong className="text-[var(--heading-color)]">Catatan Penting:</strong> Meskipun ekspansi militer terhenti
                                di Pertempuran Tours (732 M), pengaruh peradaban Islam tetap meresap ke Perancis melalui jalur damai.
                                Kota-kota seperti Narbonne dan Marseille menjadi pusat pertukaran budaya dan ilmu pengetahuan antara
                                dunia Islam dan Eropa.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

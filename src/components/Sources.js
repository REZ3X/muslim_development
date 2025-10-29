'use client';

import { Icons } from './Icons';

export default function Sources() {
    const sources = [
        {
            title: "Sejarah Singkat Perkembangan Islam di Eropa: Rusia hingga Inggris",
            publisher: "Detik.com",
            url: "https://www.detik.com/edu/detikpedia/d-5965922/sejarah-singkat-perkembangan-islam-di-eropa-rusia-hingga-inggris",
            description: "Artikel komprehensif tentang penyebaran Islam di berbagai negara Eropa termasuk Spanyol dan Perancis.",
            icon: Icons.Newspaper
        },
        {
            title: "Perkembangan Islam di Prancis: Sejarah, Populasi & Islamofobia",
            publisher: "Tirto.id",
            url: "https://tirto.id/perkembangan-islam-di-prancis-sejarah-populasi-islamofobia-gq3X",
            description: "Analisis mendalam tentang sejarah dan perkembangan Islam di Perancis dari masa lampau hingga kontemporer.",
            icon: Icons.Library
        }
    ];

    const additionalReferences = [
        "Al-Andalus: The Art of Islamic Spain (Metropolitan Museum of Art)",
        "Islamic Spain: A History of Muslims in Europe (UNESCO)",
        "The Legacy of Muslim Spain (Brill Academic Publishers)",
        "Architecture of the Islamic West: North Africa and the Iberian Peninsula, 700-1800"
    ];

    return (
        <section id="sumber" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-[var(--background)] pb-24 md:pb-20">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12 sm:mb-16 animate-fadeIn">
                    <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--heading-color)] mb-4">
                        Sumber & Referensi
                    </h2>
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="h-px w-8 sm:w-12 bg-[var(--accent)]"></div>
                        <div className="w-2 h-2 rotate-45 bg-[var(--accent)]"></div>
                        <div className="h-px w-8 sm:w-12 bg-[var(--accent)]"></div>
                    </div>
                    <p className="font-body text-base sm:text-lg text-[var(--foreground)]/80 max-w-2xl mx-auto px-4">
                        Referensi dan sumber yang digunakan dalam penyusunan materi ini
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    {sources.map((source, index) => (
                        <div
                            key={index}
                            className="bg-[var(--card-bg)] rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 animate-slideUp"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="flex items-start gap-4">
                                <source.icon className="w-12 h-12 text-[var(--primary)] flex-shrink-0" />
                                <div className="flex-1">
                                    <h3 className="font-heading text-xl font-bold text-[var(--heading-color)] mb-2">
                                        {source.title}
                                    </h3>

                                    <div className="inline-block bg-[var(--secondary)]/20 px-3 py-1 rounded-full mb-3">
                                        <span className="font-body text-xs font-semibold text-[var(--primary)]">
                                            {source.publisher}
                                        </span>
                                    </div>

                                    <p className="font-body text-sm text-[var(--foreground)]/80 mb-4 leading-relaxed">
                                        {source.description}
                                    </p>

                                    <a
                                        href={source.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 font-body text-sm font-semibold text-[var(--accent)] hover:text-[var(--primary)] transition-colors"
                                    >
                                        Baca Artikel
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="bg-[var(--card-bg)] rounded-2xl p-8 shadow-lg animate-fadeIn delay-300">
                    <h3 className="font-heading text-2xl font-bold text-[var(--heading-color)] mb-6 flex items-center gap-3">
                        <Icons.Book className="w-8 h-8 text-[var(--primary)]" />
                        Referensi Tambahan
                    </h3>

                    <div className="grid md:grid-cols-2 gap-4">
                        {additionalReferences.map((ref, index) => (
                            <div
                                key={index}
                                className="flex items-start gap-3 p-4 bg-[var(--primary)]/5 rounded-lg hover:bg-[var(--primary)]/10 transition-colors"
                            >
                                <p className="font-body text-sm text-[var(--foreground)]/80">
                                    {ref}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-12 p-6 bg-gradient-to-r from-[var(--secondary)]/20 to-[var(--accent)]/10 rounded-2xl border-l-4 border-[var(--accent)] animate-fadeIn delay-400">
                    <div className="flex items-start gap-4">
                        <Icons.Info className="w-8 h-8 text-[var(--accent)] flex-shrink-0" />
                        <div>
                            <h4 className="font-heading text-lg font-bold text-[var(--heading-color)] mb-2">
                                Catatan Akademis
                            </h4>
                            <p className="font-body text-sm text-[var(--foreground)]/80 leading-relaxed">
                                Materi ini disusun untuk tujuan edukatif berdasarkan sumber-sumber yang terpercaya.
                                Untuk penelitian akademis lebih lanjut, disarankan untuk merujuk pada sumber-sumber
                                primer dan jurnal ilmiah yang relevan. Gambar-gambar ilustrasi digunakan untuk
                                keperluan pendidikan dan tidak dimaksudkan sebagai representasi historis yang akurat.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-12 bg-gradient-to-br from-[var(--primary)]/10 to-[var(--accent)]/10 rounded-2xl p-8 shadow-lg animate-fadeIn delay-500">
                    <div className="text-center mb-8">
                        <h3 className="font-heading text-2xl font-bold text-[var(--heading-color)] mb-2 flex items-center justify-center gap-3">
                            <Icons.Users className="w-8 h-8 text-[var(--primary)]" />
                            Tim Pengembang
                        </h3>
                        <p className="font-body text-sm text-[var(--foreground)]/60">
                            Dibuat oleh Team 16
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                        <div className="bg-[var(--card-bg)] rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-[var(--primary)]/10 rounded-full">
                                    <Icons.User className="w-6 h-6 text-[var(--primary)]" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-heading text-lg font-bold text-[var(--heading-color)] mb-1">
                                        Rafif Aribah
                                    </h4>
                                    <div className="inline-block bg-[var(--accent)]/20 px-3 py-1 rounded-full mb-2">
                                        <span className="font-body text-xs font-semibold text-[var(--primary)]">
                                            Peneliti & Penyusun Materi
                                        </span>
                                    </div>
                                    <p className="font-body text-sm text-[var(--foreground)]/70">
                                        Nomor: 15
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-[var(--card-bg)] rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-[var(--primary)]/10 rounded-full">
                                    <Icons.User className="w-6 h-6 text-[var(--primary)]" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-heading text-lg font-bold text-[var(--heading-color)] mb-1">
                                        Rejaka Abimanyu Susanto
                                    </h4>
                                    <div className="inline-block bg-[var(--accent)]/20 px-3 py-1 rounded-full mb-2">
                                        <span className="font-body text-xs font-semibold text-[var(--primary)]">
                                            Programmer
                                        </span>
                                    </div>
                                    <p className="font-body text-sm text-[var(--foreground)]/70">
                                        Nomor: 20
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-12 text-center">
                    <div className="inline-block p-6 bg-[var(--card-bg)] rounded-2xl shadow-md">
                        <div className="flex items-center justify-center gap-2 mb-2">
                            <p className="font-body text-sm text-[var(--foreground)]/60">
                                Dibuat dengan
                            </p>
                            <Icons.Heart className="w-5 h-5 text-red-500" />
                            <p className="font-body text-sm text-[var(--foreground)]/60">
                                untuk tujuan edukatif
                            </p>
                        </div>
                        <p className="font-body text-xs text-[var(--foreground)]/50">
                            © 2025 - Perkembangan Islam di Eropa
                        </p>
                    </div>
                </div>

                <div className="mt-8 text-center">
                    <a
                        href="#hero"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--primary)] text-white rounded-full font-body font-semibold hover:bg-[var(--accent)] transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                        </svg>
                        Kembali ke Atas
                    </a>
                </div>
            </div>
        </section>
    );
}

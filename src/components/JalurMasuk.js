'use client';

import { Icons } from './Icons';

export default function JalurMasuk() {
    return (
        <section id="jalur-masuk" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 pattern-bg">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12 sm:mb-16 animate-fadeIn">
                    <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--heading-color)] mb-4">
                        Jalur Masuknya Islam
                    </h2>
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="h-px w-8 sm:w-12 bg-[var(--accent)]"></div>
                        <div className="w-2 h-2 rotate-45 bg-[var(--accent)]"></div>
                        <div className="h-px w-8 sm:w-12 bg-[var(--accent)]"></div>
                    </div>
                    <p className="font-body text-base sm:text-lg text-[var(--foreground)]/80 max-w-2xl mx-auto px-4">
                        Dua jalur utama masuknya Islam ke Eropa Barat melalui penaklukan dan pertukaran budaya
                    </p>
                </div>

                <div className="mb-8 sm:mb-12 animate-slideInLeft">
                    <div className="bg-[var(--card-bg)] rounded-xl sm:rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                        <div className="md:flex">
                            <div className="md:w-2/5 h-48 sm:h-64 md:h-auto relative overflow-hidden">
                                <img
                                    src="https://pict.sindonews.net/webp/732/pena/news/2022/05/06/45/762675/begini-sejarah-singkat-muslim-di-andalusia-oth.webp"
                                    alt="Andalusia Landscape"
                                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-[var(--primary)] text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full font-body font-semibold text-xs sm:text-sm">
                                    Spanyol
                                </div>
                            </div>

                            <div className="md:w-3/5 p-5 sm:p-6 md:p-8">
                                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                                    <Icons.Spain className="w-6 h-6 sm:w-8 sm:h-8" />
                                    <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--heading-color)]">
                                        Spanyol (711 M)
                                    </h3>
                                </div>

                                <div className="space-y-3 sm:space-y-4 font-body text-sm sm:text-base text-[var(--foreground)]/80">
                                    <div className="flex items-start gap-2 sm:gap-3">
                                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 mt-1.5 sm:mt-2 rounded-full bg-[var(--accent)] flex-shrink-0"></div>
                                        <p>
                                            Islam masuk ke Spanyol melalui <strong>Afrika Utara</strong>
                                        </p>
                                    </div>

                                    <div className="flex items-start gap-2 sm:gap-3">
                                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 mt-1.5 sm:mt-2 rounded-full bg-[var(--accent)] flex-shrink-0"></div>
                                        <p>
                                            Pasukan Islam menyebrangi <strong>Selat Gibraltar</strong> pada tahun <strong>711 M</strong>
                                        </p>
                                    </div>

                                    <div className="flex items-start gap-2 sm:gap-3">
                                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 mt-1.5 sm:mt-2 rounded-full bg-[var(--accent)] flex-shrink-0"></div>
                                        <p>
                                            Berhasil menaklukan wilayah <strong>Andalusia</strong> (Spanyol Selatan)
                                        </p>
                                    </div>

                                    <div className="flex items-start gap-2 sm:gap-3">
                                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 mt-1.5 sm:mt-2 rounded-full bg-[var(--accent)] flex-shrink-0"></div>
                                        <p>
                                            Islam menyebar ke seluruh <strong>Semenanjung Iberia</strong>
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-4 sm:mt-6 inline-flex items-center gap-2 bg-[var(--secondary)]/20 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg">
                                    <Icons.Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--primary)]" />
                                    <span className="font-body text-xs sm:text-sm font-semibold text-[var(--primary)]">
                                        Era Penaklukan: 711-718 M
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="animate-slideInRight">
                    <div className="bg-[var(--card-bg)] rounded-xl sm:rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                        <div className="md:flex md:flex-row-reverse">
                            <div className="md:w-2/5 h-48 sm:h-64 md:h-auto relative overflow-hidden">
                                <img
                                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Steuben_-_Bataille_de_Poitiers.png/500px-Steuben_-_Bataille_de_Poitiers.png"
                                    alt="Battle of Tours"
                                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-[var(--primary)] text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full font-body font-semibold text-xs sm:text-sm">
                                    Perancis
                                </div>
                            </div>

                            <div className="md:w-3/5 p-5 sm:p-6 md:p-8">
                                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                                    <Icons.France className="w-6 h-6 sm:w-8 sm:h-8" />
                                    <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--heading-color)]">
                                        Perancis (732 M)
                                    </h3>
                                </div>

                                <div className="space-y-4 font-body text-[var(--foreground)]/80">
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 mt-2 rounded-full bg-[var(--accent)] flex-shrink-0"></div>
                                        <p>
                                            Islam masuk ke Perancis melalui <strong>Spanyol</strong> yang telah dikuasai umat Islam
                                        </p>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 mt-2 rounded-full bg-[var(--accent)] flex-shrink-0"></div>
                                        <p>
                                            Ekspansi dilakukan dengan menyebrangi <strong>Pegunungan Pirenia</strong> yang memisahkan Spanyol dan Perancis bagian selatan
                                        </p>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 mt-2 rounded-full bg-[var(--accent)] flex-shrink-0"></div>
                                        <p>
                                            Ekspansi terhenti akibat <strong>Pertempuran Tours (732 M)</strong> untuk menghentikan kemajuan pasukan Umayyah ke utara
                                        </p>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 mt-2 rounded-full bg-[var(--accent)] flex-shrink-0"></div>
                                        <p>
                                            Hubungan Islam-Perancis tetap berlanjut melalui <strong>perdagangan dan pertukaran ilmu pengetahuan</strong>
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-6 inline-flex items-center gap-2 bg-[var(--secondary)]/20 px-4 py-2 rounded-lg">
                                    <Icons.Sword className="w-5 h-5 text-[var(--primary)]" />
                                    <span className="font-body text-sm font-semibold text-[var(--primary)]">
                                        Pertempuran Tours: 732 M
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-12 p-6 bg-[var(--accent)]/10 rounded-2xl border-l-4 border-[var(--accent)] animate-fadeIn delay-400">
                    <p className="font-body text-[var(--foreground)]/80 leading-relaxed">
                        <strong className="text-[var(--heading-color)]">Catatan Geografis:</strong> Selat Gibraltar memiliki lebar hanya sekitar 13 km pada titik tersempitnya,
                        memudahkan penyeberangan dari Afrika Utara ke Eropa. Sementara Pegunungan Pirenia membentang sepanjang 430 km,
                        menjadi batas alami antara Spanyol dan Perancis.
                    </p>
                </div>
            </div>
        </section>
    );
}

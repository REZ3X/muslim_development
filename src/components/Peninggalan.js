'use client';

import { Icons } from './Icons';

export default function Peninggalan() {
    const peninggalanSpanyol = [
        {
            name: "Istana Alhambra",
            location: "Granada",
            description: "Kompleks istana dan benteng yang menjadi mahakarya arsitektur Islam-Andalusia. Dihiasi dengan kaligrafi, mozaik, dan taman yang indah.",
            image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Dawn_Charles_V_Palace_Alhambra_Granada_Andalusia_Spain.jpg/500px-Dawn_Charles_V_Palace_Alhambra_Granada_Andalusia_Spain.jpg",
            year: "Abad ke-13-14",
            type: "Arsitektur",
            highlights: ["Istana Nasrid", "Taman Generalife", "Menara Alcazaba", "Pola geometris Islam"]
        },
        {
            name: "Masjid Cordoba",
            location: "Cordoba",
            description: "Mezquita de Córdoba - masjid agung yang dikenal dengan hutan tiang dan lengkungan bergaris merah-putih yang ikonik.",
            image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Mezquita_de_C%C3%B3rdoba_desde_el_aire_%28C%C3%B3rdoba%2C_Espa%C3%B1a%29.jpg/500px-Mezquita_de_C%C3%B3rdoba_desde_el_aire_%28C%C3%B3rdoba%2C_Espa%C3%B1a%29.jpg",
            year: "785 M",
            type: "Arsitektur",
            highlights: ["856 kolom marmer", "Mihrab dengan mozaik emas", "Arsitektur kuda-kuda", "Perpustakaan besar"]
        },
        {
            name: "Menara Giralda",
            location: "Seville",
            description: "Menara lonceng katedral yang dulunya adalah menara masjid. Contoh sempurna arsitektur Almohad.",
            image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Sevilla_Cathedral_-_Giralda.jpg/500px-Sevilla_Cathedral_-_Giralda.jpg",
            year: "1198 M",
            type: "Arsitektur",
            highlights: ["Tinggi 104 meter", "Gaya arsitektur Almohad", "Relief dekoratif", "Rampa spiral interior"]
        },
        {
            name: "Pengaruh Bahasa",
            location: "Seluruh Spanyol",
            description: "Lebih dari 4,000 kata dalam bahasa Spanyol berasal dari bahasa Arab, termasuk kata-kata sehari-hari.",
            image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80",
            year: "Warisan Linguistik",
            type: "Budaya",
            highlights: [
                "Aceituna (زيتون - zaitun)",
                "Azúcar (سكر - gula)",
                "Albañil (البناء - pembangun)",
                "Algoritmo dari Al-Khwarizmi"
            ]
        }
    ];

    const peninggalanPerancis = [
        {
            name: "Jejak Arsitektur",
            location: "Narbonne & Marseille",
            description: "Jejak arsitektur Islam masih dapat ditemukan di kota-kota Perancis selatan, terutama dalam pola bangunan dan elemen dekoratif.",
            image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&q=80",
            type: "Arsitektur",
            highlights: ["Pola geometris", "Gaya lengkungan", "Taman dalam", "Sistem irigasi"]
        },
        {
            name: "Warisan Linguistik",
            location: "Bahasa Prancis",
            description: "Istilah ilmiah dan budaya dalam bahasa Prancis yang berasal dari bahasa Arab, menunjukkan pengaruh intelektual.",
            image: "https://images.unsplash.com/photo-1516414447565-b14be0adf13e?w=800&q=80",
            type: "Budaya",
            highlights: [
                "Alambic (الأنبيق - alat distilasi)",
                "Alcool (الكحول - alkohol)",
                "Alchimie (الكيمياء - alkimia)",
                "Zéro dari sifr (صفر)"
            ]
        },
        {
            name: "Tradisi Kuliner",
            location: "Perancis Selatan",
            description: "Pengaruh kuliner dari dunia Islam terlihat dalam penggunaan rempah-rempah dan teknik memasak tertentu.",
            image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
            type: "Kuliner",
            highlights: ["Penggunaan saffron", "Teknik penyulingan", "Sirup dan manisan", "Pastry berlapis"]
        }
    ];

    return (
        <section id="peninggalan" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-[var(--background)]">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12 sm:mb-16 animate-fadeIn">
                    <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--heading-color)] mb-4">
                        Peninggalan yang Tersisa
                    </h2>
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="h-px w-8 sm:w-12 bg-[var(--accent)]"></div>
                        <div className="w-2 h-2 rotate-45 bg-[var(--accent)]"></div>
                        <div className="h-px w-8 sm:w-12 bg-[var(--accent)]"></div>
                    </div>
                    <p className="font-body text-base sm:text-lg text-[var(--foreground)]/80 max-w-2xl mx-auto px-4">
                        Warisan peradaban Islam yang masih dapat disaksikan hingga saat ini
                    </p>
                </div>

                <div className="mb-20">
                    <div className="flex items-center gap-3 mb-10 animate-slideInLeft">
                        <Icons.Spain className="w-12 h-12 text-[var(--primary)]" />
                        <h3 className="font-heading text-3xl font-bold text-[var(--heading-color)]">
                            Peninggalan di Spanyol
                        </h3>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {peninggalanSpanyol.map((item, index) => (
                            <div
                                key={index}
                                className="bg-[var(--card-bg)] rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-slideUp"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="h-56 overflow-hidden relative">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 left-4 bg-[var(--primary)] text-white px-4 py-2 rounded-full font-body font-semibold text-sm">
                                        {item.type}
                                    </div>
                                    {item.year && (
                                        <div className="absolute top-4 right-4 bg-[var(--accent)] text-white px-3 py-1 rounded-full text-sm font-body font-semibold">
                                            {item.year}
                                        </div>
                                    )}
                                </div>

                                <div className="p-6">
                                    <h4 className="font-heading text-2xl font-bold text-[var(--heading-color)] mb-2">
                                        {item.name}
                                    </h4>

                                    <div className="flex items-center gap-2 mb-4 text-[var(--foreground)]/60">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                        </svg>
                                        <span className="font-body text-sm">{item.location}</span>
                                    </div>

                                    <p className="font-body text-[var(--foreground)]/80 mb-4 leading-relaxed">
                                        {item.description}
                                    </p>

                                    <div className="pt-4 border-t border-[var(--primary)]/20">
                                        <p className="font-body text-sm font-semibold text-[var(--primary)] mb-3">
                                            Keunikan:
                                        </p>
                                        <div className="space-y-2">
                                            {item.highlights.map((highlight, idx) => (
                                                <div key={idx} className="flex items-start gap-2">
                                                    <p className="font-body text-sm text-[var(--foreground)]/70">
                                                        {highlight}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 p-6 bg-gradient-to-r from-[var(--primary)]/10 to-[var(--accent)]/10 rounded-2xl border-l-4 border-[var(--primary)] animate-fadeIn delay-400">
                        <div className="flex items-start gap-4">
                            <Icons.Trophy className="w-10 h-10 text-[var(--accent)] flex-shrink-0" />
                            <div>
                                <h4 className="font-heading text-xl font-bold text-[var(--heading-color)] mb-2">
                                    Warisan Dunia UNESCO
                                </h4>
                                <p className="font-body text-[var(--foreground)]/80 leading-relaxed">
                                    Alhambra, Generalife, dan Albayzín di Granada, serta Masjid Cordoba telah diakui sebagai
                                    Situs Warisan Dunia UNESCO, mengakui nilai universal luar biasa dari peradaban Islam di Spanyol.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <div className="flex items-center gap-3 mb-10 animate-slideInRight">
                        <Icons.France className="w-12 h-12 text-[var(--primary)]" />
                        <h3 className="font-heading text-3xl font-bold text-[var(--heading-color)]">
                            Peninggalan di Perancis
                        </h3>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {peninggalanPerancis.map((item, index) => (
                            <div
                                key={index}
                                className="bg-[var(--card-bg)] rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-slideUp"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="h-48 overflow-hidden relative">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 left-4 bg-[var(--primary)] text-white px-3 py-2 rounded-full font-body font-semibold text-sm">
                                        {item.type}
                                    </div>
                                </div>

                                <div className="p-6">
                                    <h4 className="font-heading text-xl font-bold text-[var(--heading-color)] mb-2">
                                        {item.name}
                                    </h4>

                                    <div className="flex items-center gap-2 mb-4 text-[var(--foreground)]/60">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                        </svg>
                                        <span className="font-body text-xs">{item.location}</span>
                                    </div>

                                    <p className="font-body text-sm text-[var(--foreground)]/80 mb-4 leading-relaxed">
                                        {item.description}
                                    </p>

                                    <div className="pt-4 border-t border-[var(--primary)]/20">
                                        <div className="space-y-2">
                                            {item.highlights.map((highlight, idx) => (
                                                <div key={idx} className="flex items-start gap-2">
                                                    <p className="font-body text-xs text-[var(--foreground)]/70">
                                                        {highlight}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 p-6 bg-[var(--secondary)]/20 rounded-2xl border-l-4 border-[var(--secondary)] animate-fadeIn delay-400">
                        <div className="flex items-start gap-3">
                            <Icons.Microscope className="w-6 h-6 text-[var(--accent)] flex-shrink-0 mt-0.5" />
                            <p className="font-body text-[var(--foreground)]/80 leading-relaxed">
                                <strong className="text-[var(--heading-color)]">Pengaruh Ilmiah:</strong> Banyak istilah ilmiah modern
                                dalam bahasa Prancis (dan Eropa pada umumnya) berasal dari bahasa Arab, terutama dalam bidang matematika,
                                astronomi, kimia, dan kedokteran. Ini menunjukkan besarnya kontribusi peradaban Islam terhadap
                                perkembangan ilmu pengetahuan Eropa.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

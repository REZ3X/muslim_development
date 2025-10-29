'use client';

import { Icons } from './Icons';

export default function Tokoh() {
    const tokohSpanyol = [
        {
            name: "Thariq bin Ziyad",
            role: "Panglima Perang",
            description: "Memimpin pasukan penakluk Andalusia. Namanya diabadikan dalam nama Gibraltar (Jabal Thariq - Gunung Thariq).",
            year: "711 M",
            achievement: "Menaklukan Andalusia dengan pasukan 7.000 tentara",
            image: "https://anaksholeh.sch.id/storage/1299/thariq-bin-ziyad-penakluk-andalusia-pernah-bermimpi-bertemu-nabi-saw-adk.jpg"
        },
        {
            name: "Abdurrahman ad-Dakhil",
            role: "Pendiri Kerajaan",
            description: "Pendiri Kerajaan Bani Umayah di Andalusia. Dikenal sebagai 'Elang Quraisy' karena kepemimpinannya yang cemerlang.",
            year: "756 M",
            achievement: "Mendirikan Dinasti Umayyah di Andalusia",
            image: "https://asset.kompas.com/crops/rgAIq45SK-BduhufCJr1vtxUEk8=/0x32:1199x832/1200x800/data/photo/2022/03/25/623d493f8e881.jpg"
        }
    ];

    const tokohPerancis = [
        {
            name: "Abdurrahman Al-Ghafiqi",
            role: "Gubernur Andalusia",
            description: "Memimpin ekspansi Islam ke Perancis. Wafat sebagai syahid dalam Pertempuran Tours.",
            year: "732 M",
            achievement: "Memimpin ekspansi ke Perancis Selatan",
            image: "https://pict.sindonews.net/dyn/1440/pena/news/2022/04/09/786/738167/tabiin-abdurrahman-alghafiqi-dan-kisah-berdarah-penaklukan-wilayah-prancis-xev.jpg"
        }
    ];

    return (
        <section id="tokoh" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-[var(--background)]">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12 sm:mb-16 animate-fadeIn">
                    <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--heading-color)] mb-4">
                        Tokoh-Tokoh Penting
                    </h2>
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="h-px w-8 sm:w-12 bg-[var(--accent)]"></div>
                        <div className="w-2 h-2 rotate-45 bg-[var(--accent)]"></div>
                        <div className="h-px w-8 sm:w-12 bg-[var(--accent)]"></div>
                    </div>
                    <p className="font-body text-base sm:text-lg text-[var(--foreground)]/80 max-w-2xl mx-auto px-4">
                        Pemimpin dan tokoh yang berperan dalam penyebaran Islam di Eropa Barat
                    </p>
                </div>

                <div className="mb-16">
                    <div className="flex items-center gap-3 mb-8 animate-slideInLeft">
                        <Icons.Spain className="w-10 h-10 text-[var(--primary)]" />
                        <h3 className="font-heading text-3xl font-bold text-[var(--heading-color)]">
                            Tokoh Spanyol
                        </h3>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {tokohSpanyol.map((tokoh, index) => (
                            <div
                                key={index}
                                className="bg-[var(--card-bg)] rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-slideUp"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="h-48 overflow-hidden relative">
                                    <img
                                        src={tokoh.image}
                                        alt={tokoh.name}
                                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 right-4 bg-[var(--accent)] text-white px-3 py-1 rounded-full text-sm font-body font-semibold">
                                        {tokoh.year}
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="flex items-start justify-between mb-3">
                                        <h4 className="font-heading text-2xl font-bold text-[var(--heading-color)]">
                                            {tokoh.name}
                                        </h4>
                                    </div>

                                    <div className="inline-block bg-[var(--secondary)]/20 px-3 py-1 rounded-full mb-4">
                                        <span className="font-body text-sm font-semibold text-[var(--primary)]">
                                            {tokoh.role}
                                        </span>
                                    </div>

                                    <p className="font-body text-[var(--foreground)]/80 mb-4 leading-relaxed">
                                        {tokoh.description}
                                    </p>

                                    <div className="pt-4 border-t border-[var(--primary)]/20">
                                        <div className="flex items-start gap-2">
                                            <p className="font-body text-sm text-[var(--foreground)]/70">
                                                <strong>Pencapaian:</strong> {tokoh.achievement}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <div className="flex items-center gap-3 mb-8 animate-slideInRight">
                        <Icons.France className="w-10 h-10 text-[var(--primary)]" />
                        <h3 className="font-heading text-3xl font-bold text-[var(--heading-color)]">
                            Tokoh Perancis
                        </h3>
                    </div>

                    <div className="grid md:grid-cols-1 gap-8 max-w-2xl mx-auto">
                        {tokohPerancis.map((tokoh, index) => (
                            <div
                                key={index}
                                className="bg-[var(--card-bg)] rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-slideUp"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="md:flex">
                                    <div className="md:w-2/5 h-64 md:h-auto overflow-hidden relative">
                                        <img
                                            src={tokoh.image}
                                            alt={tokoh.name}
                                            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute top-4 right-4 bg-[var(--accent)] text-white px-3 py-1 rounded-full text-sm font-body font-semibold">
                                            {tokoh.year}
                                        </div>
                                    </div>

                                    <div className="md:w-3/5 p-6">
                                        <div className="flex items-start justify-between mb-3">
                                            <h4 className="font-heading text-2xl font-bold text-[var(--heading-color)]">
                                                {tokoh.name}
                                            </h4>
                                        </div>

                                        <div className="inline-block bg-[var(--secondary)]/20 px-3 py-1 rounded-full mb-4">
                                            <span className="font-body text-sm font-semibold text-[var(--primary)]">
                                                {tokoh.role}
                                            </span>
                                        </div>

                                        <p className="font-body text-[var(--foreground)]/80 mb-4 leading-relaxed">
                                            {tokoh.description}
                                        </p>

                                        <div className="pt-4 border-t border-[var(--primary)]/20">
                                            <div className="flex items-start gap-2">
                                                <p className="font-body text-sm text-[var(--foreground)]/70">
                                                    <strong>Pencapaian:</strong> {tokoh.achievement}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-12 p-6 bg-gradient-to-r from-[var(--primary)]/10 to-[var(--accent)]/10 rounded-2xl border-l-4 border-[var(--primary)] animate-fadeIn delay-400">
                    <div className="flex items-start gap-3">
                        <Icons.Lightbulb className="w-6 h-6 text-[var(--accent)] flex-shrink-0 mt-0.5" />
                        <p className="font-body text-[var(--foreground)]/80 leading-relaxed">
                            <strong className="text-[var(--heading-color)]">Tahukah Anda?</strong> Nama "Gibraltar" berasal dari bahasa Arab
                            "Jabal Thariq" yang berarti "Gunung Thariq", diabadikan untuk mengenang Thariq bin Ziyad yang memimpin
                            penaklukan Andalusia melalui selat tersebut.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

import { carSpecs, features } from '@/data/carData';

export function SpecsGrid() {
    return (
        <section className="py-24 px-6 md:px-24 bg-aston-black relative z-20">
            <div className="max-w-7xl mx-auto">
                <h2 className="font-heading text-3xl md:text-5xl uppercase mb-16 text-white text-center tracking-wider">Technical Specifications</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
                    {carSpecs.map((spec, i) => (
                        <div key={i} className="border-t border-white/20 pt-4 hover:border-aston-green transition-colors duration-300">
                            <p className="font-sans text-aston-green uppercase text-sm tracking-widest mb-2">{spec.label}</p>
                            <p className="font-heading text-2xl md:text-4xl text-white">{spec.value}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function Features() {
    return (
        <section className="py-24 px-6 md:px-24 bg-zinc-900 border-t border-white/5 relative z-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
                {features.map((feature, i) => (
                    <div key={i} className="group cursor-default">
                        <h3 className="font-heading text-2xl uppercase mb-4 text-white group-hover:text-aston-green transition-colors duration-300">
                            {feature.title}
                        </h3>
                        <p className="font-sans text-gray-400 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                            {feature.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export function Footer() {
    return (
        <footer className="py-12 bg-black text-center relative z-20 border-t border-white/10">
            <p className="font-heading text-xl md:text-2xl uppercase tracking-[0.2em] text-white/50 hover:text-white transition-colors duration-500">
                Aston Martin
            </p>
            <p className="font-sans text-xs text-white/30 mt-4 uppercase tracking-widest">
                © {new Date().getFullYear()} Valhalla Experience
            </p>
        </footer>
    );
}

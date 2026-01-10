import { motion } from 'framer-motion';

const logos = [
    {
        name: 'Google',
        url: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg'
    },
    {
        name: 'Meta',
        url: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg'
    },
    {
        name: 'Netflix',
        url: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg'
    },
    {
        name: 'Amazon',
        url: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg'
    },
    {
        name: 'Airbnb',
        url: 'https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg'
    },
    {
        name: 'Spotify',
        url: 'https://upload.wikimedia.org/wikipedia/commons/2/26/Spotify_logo_with_text.svg'
    },
    {
        name: 'Tesla',
        url: 'https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg'
    }
];

export default function LogoCarousel() {
    // Triple the logos for a truly seamless infinite scroll
    const duplicatedLogos = [...logos, ...logos, ...logos];

    return (
        <section className="relative w-full pt-20 pb-16 overflow-hidden bg-white dark:bg-[#0A0F0D]">
            {/* Top Gradient Overlay */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#E3F2FD]/40 dark:from-primary/10 to-transparent pointer-events-none" />

            {/* Background Texture */}
            <div className="absolute inset-0 z-0 opacity-[0.4] dark:opacity-[0.1]"
                style={{
                    backgroundImage: 'radial-gradient(currentColor 0.5px, transparent 0.5px)',
                    backgroundSize: '32px 32px'
                }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-4">
                <div className="text-center mb-16 px-4">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-white mb-4 tracking-tight font-['Outfit']">
                        Trusted by job seekers who've landed at top companies
                    </h2>
                    <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 font-medium">
                        Our users have secured positions at industry-leading companies such as
                    </p>
                </div>

                <div className="relative flex overflow-hidden py-4">
                    <motion.div
                        className="flex items-center gap-16 md:gap-32 w-max"
                        animate={{
                            x: ["0%", "-33.33%"],
                        }}
                        transition={{
                            x: {
                                repeat: Infinity,
                                repeatType: "loop",
                                duration: 30,
                                ease: "linear",
                            },
                        }}
                    >
                        {duplicatedLogos.map((logo, index) => (
                            <div
                                key={`${logo.name}-${index}`}
                                className="flex items-center justify-center shrink-0 transition-opacity duration-300 opacity-100"
                            >
                                <img
                                    src={logo.url}
                                    alt={logo.name}
                                    className={`h-7 md:h-8 w-auto object-contain pointer-events-none ${logo.name === 'Tesla' ? 'dark:brightness-200 dark:invert' : ''
                                        } ${logo.name === 'Amazon' ? 'dark:brightness-0 dark:invert' : ''
                                        }`}
                                />
                            </div>
                        ))}
                    </motion.div>

                    {/* Side Gradients */}
                    <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-white dark:from-[#0A0F0D] via-white/80 dark:via-[#0A0F0D]/80 to-transparent pointer-events-none z-20" />
                    <div className="absolute inset-y-0 right-0 w-48 bg-gradient-to-l from-white dark:from-[#0A0F0D] via-white/80 dark:via-[#0A0F0D]/80 to-transparent pointer-events-none z-20" />
                </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-slate-100 dark:bg-white/5" />
        </section>
    );
}

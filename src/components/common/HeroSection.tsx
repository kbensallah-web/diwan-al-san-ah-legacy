import authHero from "@/assets/auth-hero.png";

interface HeroSectionProps {
    quote: string;
    author: string;
    isRtl: boolean;
}

const HeroSection = ({ quote, author, isRtl }: HeroSectionProps) => {
    return (
        <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden items-end">
            <img
                src={authHero}
                alt="Algerian artisan at work"
                className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
            <div className="relative z-10 p-12 pb-16 text-white max-w-lg" dir={isRtl ? "rtl" : "ltr"}>
                <blockquote className="text-xl md:text-2xl font-display leading-relaxed mb-4 opacity-95">
                    "{quote}"
                </blockquote>
                <cite className="text-sm opacity-70 not-italic">{author}</cite>
            </div>
        </div>
    );
};

export default HeroSection;

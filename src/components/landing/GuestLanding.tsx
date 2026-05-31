import { Link } from "react-router-dom";
import { ArrowLeft, Play, BookOpen, ShoppingBag, Users, Sparkles, UserPlus, ShieldCheck, QrCode, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import CraftCard from "@/components/CraftCard";
import ProductCard from "@/components/ProductCard";
import heroImage from "@/assets/hero-crafts.jpg";
import craftPottery from "@/assets/craft-pottery.jpg";
import craftWeaving from "@/assets/craft-weaving.jpg";
import craftCopper from "@/assets/craft-copper.jpg";
import craftLeather from "@/assets/craft-leather.jpg";
import { allCrafts } from "@/data/crafts";

const featuredProducts = [
    { id: "1", title: "طاجين فخاري مزخرف", price: 4500, image: craftPottery, artisan: "الحاج محمد", region: "تيزي وزو" },
    { id: "2", title: "زربية تقليدية أمازيغية", price: 35000, image: craftWeaving, artisan: "فاطمة بنت علي", region: "غرداية" },
    { id: "3", title: "إبريق نحاسي منقوش", price: 8500, image: craftCopper, artisan: "عمر بن يوسف", region: "قسنطينة" },
    { id: "4", title: "حقيبة جلدية يدوية", price: 12000, image: craftLeather, artisan: "أحمد بوزيد", region: "تلمسان" },
];

const stats = [
    { number: "50+", label: "حرفة موثقة" },
    { number: "200+", label: "حرفي مسجل" },
    { number: "48", label: "ولاية مغطاة" },
    { number: "1000+", label: "منتج متاح" },
];

const GuestLanding = () => {
    return (
        <div className="animate-fade-in">
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center">
                <div className="absolute inset-0">
                    <img src={heroImage} alt="Heritage crafts" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-l from-heritage-brown/95 via-heritage-brown/70 to-heritage-brown/40" />
                </div>
                <div className="container mx-auto relative z-10 px-6">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-heritage-cream text-sm mb-6 animate-fade-up">
                            <Sparkles className="w-4 h-4" />
                            انضم إلى حماة التراث الجزائري
                        </span>
                        <h1 className="font-display text-5xl md:text-7xl font-bold text-heritage-cream leading-tight mb-6 animate-fade-up">
                            اكتشف، تعلّم <br />واحمِ صناعتنا
                        </h1>
                        <p className="text-xl text-heritage-cream/90 leading-relaxed mb-8 max-w-2xl animate-fade-up">
                            منصة ديوان الصنعة تجمع الحرفيين، الباحثين، والمحبين للتراث في فضاء واحد لحفظ الذاكرة الوطنية.
                        </p>
                        <div className="flex flex-wrap items-center gap-4 animate-fade-up">
                            <Link to="/register">
                                <Button size="lg" className="bg-[#8B6F47] hover:bg-[#6D5A38] text-white text-lg px-10 h-14 font-bold shadow-xl scale-105 transition-transform">
                                    أنشئ حسابك الآن
                                    <UserPlus className="w-5 h-5 mr-3" />
                                </Button>
                            </Link>
                            <Link to="/explore">
                                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 text-lg px-8 h-14">
                                    تصفح الحرف
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 bg-primary">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, i) => (
                            <div key={i} className="text-center">
                                <p className="font-display text-4xl font-bold text-primary-foreground mb-2">{stat.number}</p>
                                <p className="text-primary-foreground/80 text-sm">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products (Marketplace Preview) */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-baseline mb-12 gap-4">
                        <div>
                            <h2 className="font-display text-4xl font-bold text-[#1F2937]">روائع الحرف الجزائرية</h2>
                            <p className="text-[#6B7280] mt-2">تسوق منتجات أصيلة بجودة مضمونة من صناعنا المهرة</p>
                        </div>
                        <Link to="/marketplace" className="text-[#8B6F47] font-bold flex items-center gap-2 hover:underline group">
                            عرض المتجر الكامل <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                        </Link>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {featuredProducts.map((p) => (
                            <div key={p.id} className="group cursor-pointer">
                                <ProductCard {...p} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Authenticity Verification CTA Section */}
            <section className="py-24 bg-[#1F2937] text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 pointer-events-none">
                    <QrCode className="w-full h-full scale-150 rotate-12" />
                </div>
                <div className="container mx-auto px-6 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="inline-block px-4 py-1 rounded-full bg-heritage-gold/20 text-heritage-gold font-bold text-sm mb-6 border border-heritage-gold/30">
                                ضمان ديوان الصنعة
                            </span>
                            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 leading-tight">
                                هل اشتريت قطعة <br />وتريد التأكد من أصالتها؟
                            </h2>
                            <p className="text-white/70 text-lg mb-10 leading-relaxed max-w-xl">
                                كل منتج معتمد من منصتنا يحمل شهادة أصالة مشفرة. استخدم الرقم التسلسلي أو امسح رمز الـ QR للتأكد من هوية الحرفي ومنطقة الإنتاج ونوع المواد المستخدمة.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link to="/verify">
                                    <Button size="lg" className="bg-heritage-gold hover:bg-heritage-gold/80 text-[#1F2937] font-bold px-8 h-14 text-lg gap-3">
                                        <ShieldCheck className="w-5 h-5" />
                                        تحقق من الشهادة الآن
                                    </Button>
                                </Link>
                                <div className="flex items-center gap-4 text-white/50 text-sm italic">
                                    <CheckCircle2 className="w-5 h-5 text-heritage-gold" />
                                    أكثر من 1000 قطعة موثقة
                                </div>
                            </div>
                        </div>
                        <div className="relative group">
                            <div className="absolute inset-0 bg-heritage-gold/20 blur-3xl rounded-full scale-75 group-hover:scale-90 transition-transform duration-700"></div>
                            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[30px] p-8 md:p-12 relative">
                                <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative">
                                    <img
                                        src={craftPottery}
                                        alt="Authentic Craft"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                                    <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full border-2 border-heritage-gold overflow-hidden">
                                                <div className="w-full h-full bg-heritage-gold/20 flex items-center justify-center">
                                                    <Users className="w-5 h-5 text-heritage-gold" />
                                                </div>
                                            </div>
                                            <div>
                                                <p className="text-xs text-white/60">الحرفي المعتمد</p>
                                                <p className="text-sm font-bold text-white">الحاج محمد</p>
                                            </div>
                                        </div>
                                        <div className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-lg border border-white/20 flex items-center gap-2">
                                            <QrCode className="w-4 h-4 text-heritage-gold" />
                                            <span className="text-[10px] font-mono text-white">DSA-2025</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-8 flex items-center gap-6 justify-center opacity-50">
                                    <div className="h-px flex-1 bg-white/20"></div>
                                    <p className="text-[10px] uppercase tracking-[0.2em]">معتمد رسمياً</p>
                                    <div className="h-px flex-1 bg-white/20"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust & Heritage Section */}
            <section className="py-24 bg-[#F5F3F0] section-pattern">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="font-display text-4xl font-bold text-[#1F2937] mb-6">مهمتنا: الحفاظ على الأصالة</h2>
                    <div className="grid md:grid-cols-3 gap-12 mt-16 text-start">
                        <div className="p-8 bg-white rounded-2xl shadow-sm border border-black/5">
                            <div className="w-12 h-12 bg-[#8B6F47]/10 rounded-xl flex items-center justify-center mb-6">
                                <ShoppingBag className="text-[#8B6F47] w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-xl mb-3">دعم مباشر</h3>
                            <p className="text-[#6B7280] text-sm leading-relaxed">ربحك يذهب مباشرة للحرفي لضمان استمرارية حرفته وتطوير ورشته.</p>
                        </div>
                        <div className="p-8 bg-white rounded-2xl shadow-sm border border-black/5">
                            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                                <BookOpen className="text-blue-600 w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-xl mb-3">توثيق علمي</h3>
                            <p className="text-[#6B7280] text-sm leading-relaxed">نستخدم معايير دولية (ISCO-08) لتوثيق كل حرفة وتاريخها بدقة أكاديمية.</p>
                        </div>
                        <div className="p-8 bg-white rounded-2xl shadow-sm border border-black/5">
                            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-6">
                                <Users className="text-green-600 w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-xl mb-3">مجتمع شغوف</h3>
                            <p className="text-[#6B7280] text-sm leading-relaxed">انضم لآلاف الجزائريين المهتمين بحفظ الهوية الوطنية وتطوير الحرف.</p>
                        </div>
                    </div>
                    <div className="mt-20 p-12 bg-[#1F2937] rounded-3xl text-white">
                        <h3 className="text-2xl font-bold mb-4">هل أنت مستعد لتكون جزءاً من القصة؟</h3>
                        <Link to="/register">
                            <Button size="lg" className="bg-[#8B6F47] hover:bg-[#6D5A38] text-white px-10 mt-4">ابدأ رحلتك اليوم</Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default GuestLanding;

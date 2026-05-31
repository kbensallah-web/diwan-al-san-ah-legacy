import { useParams, Link } from "react-router-dom";
import {
    ShieldCheck,
    MapPin,
    User,
    Calendar,
    Package,
    Search,
    CheckCircle2,
    AlertCircle,
    QrCode,
    Download,
    ExternalLink,
    Info,
    Award
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import Layout from "@/components/Layout";
import { useState, useEffect } from "react";
import craftPottery from "@/assets/craft-pottery.jpg";


const VerificationPage = () => {
    const { id } = useParams();
    const [searchId, setSearchId] = useState(id || "");
    const [loading, setLoading] = useState(false);
    const [certData, setCertData] = useState<any>(null);
    const [error, setError] = useState(false);

    useEffect(() => {
        if (id) {
            handleSearch(id);
        }
    }, [id]);

    const handleSearch = async (targetId?: string) => {
        const idToSearch = targetId || searchId;
        if (!idToSearch) return;

        setLoading(true);
        setError(false);

        // Mock verification database
        const mockCertificates: Record<string, any> = {
            "DSA-POTTERY-001": {
                no: "DSA-POTTERY-001",
                productName: "طاجين فخاري منقوش",
                productImage: craftPottery,
                artisanName: "الحاج محمد بن علي",
                craftType: "صناعة الفخار التقليدي",
                citpCode: "CITP-08/2341",
                wilaya: "تيزي وزو - منطقة آيث يعلى",
                materials: "طين طبيعي (أسود وأبيض)، أكسيد المنجنيز، أصباغ نباتية حمراء",
                issuedAt: "2025-05-12",
                status: "verified",
                verifyUrl: `https://diwane-essanaa.dz/verify/DSA-POTTERY-001`
            },
            "DSA-WEAVING-002": {
                no: "DSA-WEAVING-002",
                productName: "زربية أمازيغية (أفلوس)",
                productImage: "/assets/craft-weaving.jpg", // Fallback to asset path if import not available
                artisanName: "السيدة فاطمة الزهراء",
                craftType: "النسيج التقليدي اليدوي",
                citpCode: "CITP-08/1120",
                wilaya: "غرداية - وادي ميزاب",
                materials: "صوف غنم طبيعي، أصباغ عضوية (نيلم، قشور رمان)",
                issuedAt: "2025-08-20",
                status: "verified",
                verifyUrl: `https://diwane-essanaa.dz/verify/DSA-WEAVING-002`
            }
        };

        setTimeout(() => {
            const found = mockCertificates[idToSearch.toUpperCase()] || (idToSearch.includes("DSA") ? {
                no: idToSearch,
                productName: "منتج تراثي معتمد",
                productImage: craftPottery,
                artisanName: "حرفي مسجل",
                craftType: "حرفة تقليدية جزائرية",
                citpCode: "CITP-08/0000",
                wilaya: "الجزائر",
                materials: "مواد طبيعية أصيلة",
                issuedAt: "2025-01-01",
                status: "verified",
                verifyUrl: `https://diwane-essanaa.dz/verify/${idToSearch}`
            } : null);

            if (found && found.no) {
                setCertData(found);
            } else {
                setCertData(null);
                setError(true);
            }
            setLoading(false);
        }, 800);
    };

    return (
        <Layout>
            <div className="container mx-auto px-4 py-16 md:py-24 max-w-5xl">
                <div className="text-center mb-12">
                    <div className="w-20 h-20 bg-heritage-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <ShieldCheck className="w-10 h-10 text-heritage-gold" />
                    </div>
                    <h1 className="font-display text-4xl font-bold text-foreground mb-4">التحقق من الأصالة</h1>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        منصة ديوان الصنعة تضمن لك الحصول على منتجات حرفية جزائرية أصيلة. أدخل رقم الشهادة للتحقق من بيانات المنتج والحرفي.
                    </p>
                </div>

                {/* Search Bar */}
                <div className="bg-secondary/30 p-8 rounded-3xl border border-primary/10 shadow-lg mb-12">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                            <Input
                                placeholder="أدخل رقم الشهادة (مثال: DSA-2025-00123)"
                                className="pr-12 h-14 text-lg bg-background border-2 border-primary/20 focus-visible:ring-primary"
                                value={searchId}
                                onChange={(e) => setSearchId(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            />
                        </div>
                        <Button onClick={() => handleSearch()} disabled={loading} className="h-14 px-10 text-lg font-bold gap-2">
                            {loading ? "جاري التحقق..." : "تحقق الآن"}
                        </Button>
                    </div>
                </div>

                {/* Results */}
                {certData && (
                    <div className="animate-fade-up">
                        <div className="bg-white rounded-3xl border-4 md:border-8 border-heritage-gold/30 shadow-2xl overflow-hidden relative p-1 transition-all">
                            <div className="border-2 border-heritage-gold rounded-2xl overflow-hidden relative bg-white">
                                {/* Authenticity Watermark */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.03] rotate-12 scale-150">
                                    <Award className="w-[800px] h-[800px]" />
                                </div>

                                {/* Certificate Header */}
                                <div className="bg-heritage-gold p-10 text-white text-center relative overflow-hidden border-b-4 border-heritage-gold">
                                    <div className="absolute top-0 right-0 p-8 opacity-10">
                                        <img
                                            src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(certData.verifyUrl)}&color=ffffff&bgcolor=ffffff00`}
                                            alt="QR Background"
                                            className="w-48 h-48"
                                        />
                                    </div>
                                    <div className="absolute top-0 left-0 p-8 opacity-10">
                                        <ShieldCheck className="w-48 h-48" />
                                    </div>
                                    <div className="relative z-10">
                                        <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/20 rounded-full text-xs font-bold uppercase tracking-[0.2em] backdrop-blur-md mb-6 border border-white/30">
                                            <CheckCircle2 className="w-4 h-4" />
                                            الجمهورية الجزائرية الديمقراطية الشعبية
                                        </div>
                                        <h2 className="text-2xl md:text-3xl font-display font-bold mb-2">شهادة توثيق الحرفة والأصالة</h2>
                                        <p className="text-heritage-cream/80 font-mono tracking-widest text-base md:text-lg">{certData.no}</p>
                                    </div>
                                </div>

                                {/* Certificate Body */}
                                <div className="p-8 md:p-14 relative z-10">
                                    <div className="grid md:grid-cols-12 gap-12 items-center">
                                        <div className="md:col-span-4 space-y-8">
                                            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl border-4 border-heritage-gold/20 bg-muted group relative">
                                                <img src={certData.productImage} alt={certData.productName} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-700" />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                                <div className="absolute bottom-4 left-4 right-4 text-white text-xs font-bold text-center">
                                                    صورة المنتج الموثق
                                                </div>
                                            </div>
                                            <div className="p-6 bg-heritage-cream/20 rounded-xl space-y-4 border border-heritage-gold/20 text-center">
                                                <div className="mx-auto w-24 h-24 bg-white p-2 rounded-lg shadow-sm border border-black/5 flex items-center justify-center overflow-hidden">
                                                    <img
                                                        src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(certData.verifyUrl)}`}
                                                        alt="Verification QR"
                                                        className="w-full h-full object-contain"
                                                    />
                                                </div>
                                                <p className="text-[10px] text-muted-foreground font-mono leading-tight">
                                                    HASH: {certData.no.toLowerCase()}-verified-auth-2025
                                                </p>
                                            </div>
                                        </div>

                                        <div className="md:col-span-8 space-y-10">
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8">
                                                <div className="space-y-1 border-r-2 border-heritage-gold/10 pr-6">
                                                    <label className="text-[10px] font-bold text-heritage-gold uppercase tracking-[0.2em] flex items-center gap-2 mb-1">
                                                        <Package className="w-3 h-3" /> مسمى المنتج
                                                    </label>
                                                    <p className="text-2xl font-bold text-foreground">{certData.productName}</p>
                                                </div>
                                                <div className="space-y-1 border-r-2 border-heritage-gold/10 pr-6">
                                                    <label className="text-[10px] font-bold text-heritage-gold uppercase tracking-[0.2em] flex items-center gap-2 mb-1">
                                                        <User className="w-3 h-3" /> الحرفي الصانع
                                                    </label>
                                                    <p className="text-2xl font-bold text-foreground">{certData.artisanName}</p>
                                                </div>
                                                <div className="space-y-1 border-r-2 border-heritage-gold/10 pr-6">
                                                    <label className="text-[10px] font-bold text-heritage-gold uppercase tracking-[0.2em] flex items-center gap-2 mb-1">
                                                        <Award className="w-3 h-3" /> التصنيف الدولي (ISCO-08)
                                                    </label>
                                                    <p className="text-xl font-medium text-foreground">{certData.craftType}</p>
                                                    <span className="inline-block text-[10px] font-mono bg-heritage-gold/10 text-heritage-gold px-2 py-0.5 rounded-md mt-1 border border-heritage-gold/20">
                                                        {certData.citpCode}
                                                    </span>
                                                </div>
                                                <div className="space-y-1 border-r-2 border-heritage-gold/10 pr-6">
                                                    <label className="text-[10px] font-bold text-heritage-gold uppercase tracking-[0.2em] flex items-center gap-2 mb-1">
                                                        <MapPin className="w-3 h-3" /> المنطقة والمنشأ
                                                    </label>
                                                    <p className="text-xl font-medium text-foreground">{certData.wilaya}</p>
                                                </div>
                                                <div className="sm:col-span-2 space-y-1 border-r-2 border-heritage-gold/10 pr-6">
                                                    <label className="text-[10px] font-bold text-heritage-gold uppercase tracking-[0.2em] flex items-center gap-2 mb-1">
                                                        <Info className="w-3 h-3" /> المواصفات التقنية والمواد
                                                    </label>
                                                    <p className="text-lg text-muted-foreground leading-relaxed">{certData.materials}</p>
                                                </div>
                                            </div>

                                            <div className="pt-10 flex flex-col sm:flex-row justify-between items-end gap-10 border-t border-heritage-gold/20">
                                                <div className="space-y-4">
                                                    <p className="text-[10px] font-bold text-muted-foreground uppercase opacity-50 tracking-widest">تحرير بتاريخ</p>
                                                    <p className="text-lg font-mono font-bold">{certData.issuedAt}</p>
                                                </div>
                                                <div className="text-center space-y-2">
                                                    <div className="w-40 h-16 border-b border-black/10 flex items-center justify-center italic font-serif text-2xl text-heritage-gold/60">
                                                        Diwane Essanaa
                                                    </div>
                                                    <p className="text-[10px] font-bold text-muted-foreground">ختم واعتماد المنصة</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-4 mt-12 mb-8">
                            <Button className="bg-[#1F2937] hover:bg-black text-white font-bold gap-3 px-10 py-7 rounded-2xl shadow-xl transition-all hover:-translate-y-1">
                                <Download className="w-6 h-6" />
                                تحميل النسخة الرسمية المؤرشفة
                            </Button>
                            <Button variant="outline" className="border-heritage-gold text-heritage-gold hover:bg-heritage-gold/5 font-bold gap-3 px-10 py-7 rounded-2xl" asChild>
                                <Link to={`/product/1`}>
                                    <ExternalLink className="w-6 h-6" />
                                    زيارة صفحة المنتج الكاملة
                                </Link>
                            </Button>
                        </div>
                    </div>
                )}

                {error && (
                    <div className="animate-in fade-in zoom-in duration-300">
                        <div className="bg-red-50 border-2 border-red-100 p-12 rounded-3xl text-center">
                            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <AlertCircle className="w-10 h-10 text-red-500" />
                            </div>
                            <h2 className="text-3xl font-bold text-red-900 mb-4">عذراً‪،‬ الشهادة غير صالحة</h2>
                            <p className="text-red-700/80 mb-8 max-w-md mx-auto text-lg leading-relaxed">
                                رقم الشهادة الذي أدخلته غير مطابق لأي سجل في قاعدة بياناتنا الأصلية. يرجى التأكد من الرقم والرمز المسحي.
                            </p>
                            <Button variant="outline" onClick={() => setError(false)} className="px-10 h-12">
                                محاولة رقم آخر
                            </Button>
                        </div>
                    </div>
                )}

                {/* How it Works Section */}
                {!certData && !loading && !error && (
                    <div className="mt-20">
                        <h2 className="text-2xl font-bold text-center mb-12 flex items-center justify-center gap-3">
                            <div className="h-px w-12 bg-heritage-gold/30"></div>
                            كيف نضمن لك الأصالة؟
                            <div className="h-px w-12 bg-heritage-gold/30"></div>
                        </h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                {
                                    icon: <User className="w-6 h-6" />,
                                    title: "توثيق الحرفي",
                                    desc: "كل حرفي مسجل يخضع لعملية تدقيق في هويته ومهارته وخبرته الميدانية."
                                },
                                {
                                    icon: <ShieldCheck className="w-6 h-6" />,
                                    title: "فحص المنتج",
                                    desc: "يتم فحص المواد الخام وطريقة الإنجاز للتأكد من مطابقتها للمعايير التراثية."
                                },
                                {
                                    icon: <QrCode className="w-6 h-6" />,
                                    title: "هوية رقمية",
                                    desc: "يتم توليد رقم موحد ورمز QR مشفر لكل قطعة تخرج من ورشة الحرفي."
                                }
                            ].map((step, i) => (
                                <div key={i} className="bg-white p-8 rounded-2xl border border-black/5 shadow-sm text-center group hover:shadow-md transition-shadow">
                                    <div className="w-14 h-14 bg-heritage-gold/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-heritage-gold group-hover:scale-110 transition-transform">
                                        {step.icon}
                                    </div>
                                    <h3 className="font-bold text-lg mb-3 tracking-wide">{step.title}</h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
};


export default VerificationPage;

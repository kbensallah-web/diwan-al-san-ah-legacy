import { Link } from "react-router-dom";
import {
    ArrowLeft, LayoutDashboard, ShoppingBag,
    History, Heart, Bell, MessageSquare,
    Search, Star, TrendingUp, Sparkles, ShieldCheck, QrCode, CheckCircle2, Package, MapPin
} from "lucide-react";
import craftPottery from "@/assets/craft-pottery.jpg";
import craftWeaving from "@/assets/craft-weaving.jpg";
import craftCopper from "@/assets/craft-copper.jpg";
import craftLeather from "@/assets/craft-leather.jpg";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";

const MemberLanding = () => {
    const { user } = useAuth();

    return (
        <div className="animate-fade-in bg-[#FAF9F6] min-h-screen pt-24 pb-16">
            <div className="container mx-auto px-6">
                {/* Welcome Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
                    <div>
                        <h1 className="font-display text-3xl font-bold text-[#1F2937]">مرحباً بعودتك، {user?.name} 👋</h1>
                        <p className="text-[#6B7280] mt-1">تصفح آخر تحديثات الحرف والمنتجات التي تهمك.</p>
                    </div>
                    <div className="flex gap-3">
                        <Link to={`/dashboard/${user?.role}`}>
                            <Button className="bg-[#8B6F47] hover:bg-[#6D5A38] text-white gap-2">
                                <LayoutDashboard className="w-4 h-4" />
                                لوحة التحكم
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Quick Stats / Overview */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                    <Card className="border-none shadow-sm bg-white">
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                                <ShoppingBag className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-xs text-[#6B7280]">طلبياتك</p>
                                <p className="text-xl font-bold">12</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-none shadow-sm bg-white">
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-pink-50 flex items-center justify-center text-pink-600">
                                <Heart className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-xs text-[#6B7280]">المفضلة</p>
                                <p className="text-xl font-bold">45</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-none shadow-sm bg-white">
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-orange-600">
                                <History className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-xs text-[#6B7280]">المشاهدات</p>
                                <p className="text-xl font-bold">280</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-none shadow-sm bg-white">
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                                <MessageSquare className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-xs text-[#6B7280]">الرسائل</p>
                                <p className="text-xl font-bold">3</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid lg:grid-cols-3 gap-10">
                    {/* Main Content Area */}
                    <div className="lg:col-span-2 space-y-12">
                        {/* For You / Recommended */}
                        <section>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="font-display text-2xl font-bold text-[#1F2937] flex items-center gap-2">
                                    <Sparkles className="w-5 h-5 text-[#8B6F47]" />
                                    مقترح لك
                                </h2>
                                <Link to="/explore" className="text-xs text-[#8B6F47] font-bold">المزيد</Link>
                            </div>
                            <div className="grid sm:grid-cols-2 gap-6">
                                <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-black/5 group cursor-pointer hover:shadow-md transition-shadow">
                                    <div className="h-48 overflow-hidden">
                                        <img src={craftWeaving} alt="Weaving Ghardaia" className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500" />
                                    </div>
                                    <div className="p-4">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="text-[10px] font-bold bg-[#8B6F47]/10 text-[#8B6F47] px-2 py-0.5 rounded">تاريخ</span>
                                            <span className="text-[10px] text-muted-foreground italic">5 دقائق قراءة</span>
                                        </div>
                                        <h3 className="font-bold group-hover:text-[#8B6F47] transition-colors">فن النسيج في غرداية</h3>
                                        <p className="text-xs text-[#6B7280] mt-1">تاريخ وحكايات من قلب الصحراء عبر الأجيال.</p>
                                    </div>
                                </div>
                                <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-black/5 group cursor-pointer hover:shadow-md transition-shadow">
                                    <div className="h-48 overflow-hidden">
                                        <img src={craftCopper} alt="Copper Engraving" className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500" />
                                    </div>
                                    <div className="p-4">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="text-[10px] font-bold bg-blue-50 text-blue-600 px-2 py-0.5 rounded">دليل العمل</span>
                                            <span className="text-[10px] text-muted-foreground italic">12 دقيقة قراءة</span>
                                        </div>
                                        <h3 className="font-bold group-hover:text-[#8B6F47] transition-colors">أدوات النقش على النحاس</h3>
                                        <p className="text-xs text-[#6B7280] mt-1">دليل شامل للأدوات التقليدية المستخدمة في قسنطينة.</p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Trending Items */}
                        <section>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="font-display text-2xl font-bold text-[#1F2937] flex items-center gap-2">
                                    <TrendingUp className="w-5 h-5 text-red-500" />
                                    الأكثر طلباً هذا الأسبوع
                                </h2>
                            </div>
                            <div className="bg-white rounded-2xl p-6 shadow-sm border border-black/5">
                                <div className="space-y-6">
                                    {[
                                        { title: "طاجين فخاري مزخرف", price: "4,500 دج", image: craftPottery, loc: "تيزي وزو" },
                                        { title: "زربية أمازيغية أصيلة", price: "35,000 دج", image: craftWeaving, loc: "غرداية" },
                                        { title: "إبريق نحاسي منقوش", price: "8,500 دج", image: craftCopper, loc: "قسنطينة" }
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-4 group cursor-pointer hover:bg-gray-50 p-2 rounded-xl transition-colors">
                                            <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 border border-black/5">
                                                <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-bold text-sm group-hover:text-[#8B6F47] transition-colors">{item.title}</p>
                                                <p className="text-[10px] text-[#6B7280]">المنطقة: {item.loc}</p>
                                            </div>
                                            <div className="text-end">
                                                <p className="font-bold text-[#8B6F47]">{item.price}</p>
                                                <div className="flex text-yellow-400">
                                                    <Star className="w-3 h-3 fill-current" />
                                                    <Star className="w-3 h-3 fill-current" />
                                                    <Star className="w-3 h-3 fill-current" />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* Authenticity Guarantee Photo Section */}
                        <section className="bg-[#1F2937] rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
                                <QrCode className="w-full h-full scale-110" />
                            </div>
                            <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center">
                                <div>
                                    <div className="flex items-center gap-2 text-heritage-gold mb-4">
                                        <ShieldCheck className="w-6 h-6" />
                                        <span className="font-bold text-sm uppercase tracking-widest">ضمان الأصالة</span>
                                    </div>
                                    <h2 className="text-3xl font-bold mb-6 leading-tight">كل قطعة تروي قصة حقيقية</h2>
                                    <p className="text-white/70 text-sm mb-8 leading-relaxed">
                                        نحن لا نبيع مجرد منتجات‪،‬ بل نوثق تاريخاً. كل منتج تشتريه عبر ديوان الصنعة يأتي مع شهادة أصالة رقمية تضمن لك حقوقك وتدعم الحرفي المبدع.
                                    </p>
                                    <Link to="/verify">
                                        <Button className="bg-heritage-gold hover:bg-heritage-gold/80 text-[#1F2937] font-bold px-8">
                                            تحقق من مقتنياتك
                                        </Button>
                                    </Link>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="aspect-square rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl">
                                        <img src={craftLeather} alt="Leather" className="w-full h-full object-cover" />
                                    </div>
                                    <div className="aspect-square rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl mt-8">
                                        <img src={craftPottery} alt="Pottery" className="w-full h-full object-cover" />
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* Sidebar Area */}
                    <div className="space-y-8">
                        {/* Notifications Panel */}
                        <section className="bg-white rounded-2xl p-6 shadow-sm border border-black/5">
                            <h2 className="font-display text-xl font-bold mb-6 flex items-center gap-2">
                                <Bell className="w-5 h-5 text-[#8B6F47]" />
                                التنبيهات
                            </h2>
                            <div className="space-y-4">
                                <div className="flex gap-3 text-xs">
                                    <div className="w-2 h-2 rounded-full bg-[#8B6F47] mt-1 flex-shrink-0" />
                                    <p><span className="font-bold">تحديث:</span> تم شحن طلبيتك رقم #10293.</p>
                                </div>
                                <div className="flex gap-3 text-xs">
                                    <div className="w-2 h-2 rounded-full bg-[#8B6F47] mt-1 flex-shrink-0" />
                                    <p><span className="font-bold">رسالة:</span> تلقيت رداً على استفسارك حول الحلي.</p>
                                </div>
                                <div className="flex gap-3 text-xs opacity-50">
                                    <div className="w-2 h-2 rounded-full bg-gray-300 mt-1 flex-shrink-0" />
                                    <p>تم تفعيل حسابك كباحث بنجاح.</p>
                                </div>
                            </div>
                            <Button variant="ghost" className="w-full mt-6 text-xs text-[#8B6F47]">عرض الكل</Button>
                        </section>

                        {/* Quick Actions */}
                        <section className="bg-[#8B6F47] rounded-2xl p-6 text-white text-center">
                            <h3 className="font-bold mb-4">هل لديك قطعة أثرية؟</h3>
                            <p className="text-xs opacity-80 mb-6 leading-relaxed">اطلب شهادة التحقق للأصالة الآن ووثق ملكيتك للقطع التقليدية.</p>
                            <Link to="/verify">
                                <Button className="bg-white text-[#8B6F47] hover:bg-heritage-cream w-full font-bold">طلب تحقق</Button>
                            </Link>
                        </section>

                        {/* Support */}
                        <div className="text-center p-4">
                            <p className="text-xs text-[#6B7280]">تحتاج مساعدة؟ تواصل مع الدعم الفني 24/7</p>
                            <Button variant="link" className="text-xs text-[#8B6F47] h-auto p-0 mt-1">مركز المساعدة</Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MemberLanding;

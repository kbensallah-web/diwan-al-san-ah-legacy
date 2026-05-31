import Layout from "@/components/Layout";
import {
    ShoppingBag,
    Heart,
    MapPin,
    Settings,
    Package,
    Star,
    Clock,
    ArrowRight
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import craftPottery from "@/assets/craft-pottery.jpg";

const CustomerDashboard = () => {
    const { user } = useAuth();
    return (
        <Layout>
            <div className="container mx-auto px-4 py-24">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
                    <div>
                        <h1 className="font-display text-4xl font-bold text-foreground">حسابي</h1>
                        <p className="text-muted-foreground mt-2">أهلاً بك، {user?.name || "سارة"}. تتبع طلبياتك ومنتجاتك المفضلة هنا.</p>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="outline" className="gap-2">
                            <Settings className="w-4 h-4" />
                            تعديل الملف الشخصي
                        </Button>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Orders Summary */}
                        <div className="grid sm:grid-cols-2 gap-6">
                            {[
                                { title: "طلبات نشطة", value: "2", icon: Clock, bg: "bg-orange-50", color: "text-orange-500" },
                                { title: "إجمالي الطلبات", value: "12", icon: ShoppingBag, bg: "bg-blue-50", color: "text-blue-500" }
                            ].map((stat, i) => (
                                <Card key={i} className="border-border/50 shadow-sm overflow-hidden">
                                    <CardContent className="p-6 flex items-center gap-4">
                                        <div className={`${stat.bg} ${stat.color} p-4 rounded-2xl`}>
                                            <stat.icon className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                                            <p className="text-2xl font-bold">{stat.value}</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        {/* Recent Orders */}
                        <Card className="border-border/50 shadow-sm">
                            <CardHeader className="flex flex-row items-center justify-between pb-4">
                                <CardTitle className="text-xl font-bold">الطلبات الأخيرة</CardTitle>
                                <Button variant="ghost" size="sm" className="text-primary font-bold">عرض الكل</Button>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {[
                                    { id: "#ORD-9901", item: "فخار مزخرف", price: "4,500 د.ج", date: "24 ماي 2026", status: "في الطريق", statusColor: "text-orange-500 bg-orange-50" },
                                    { id: "#ORD-9844", item: "زربية نايلي", price: "18,000 د.ج", date: "10 ماي 2026", status: "تم التسليم", statusColor: "text-green-500 bg-green-50" }
                                ].map((order, i) => (
                                    <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-muted/20 rounded-2xl gap-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-background rounded-xl overflow-hidden border border-border">
                                                <img src={craftPottery} alt="" className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <p className="font-bold">{order.item}</p>
                                                <p className="text-xs text-muted-foreground">{order.id} • {order.date}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between sm:justify-end gap-6">
                                            <span className="font-bold text-primary">{order.price}</span>
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${order.statusColor}`}>
                                                {order.status}
                                            </span>
                                            <Button variant="ghost" size="icon" className="hidden sm:flex">
                                                <ArrowRight className="w-4 h-4 rotate-180" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>

                        {/* Favorites Preview */}
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold flex items-center gap-2 px-2">
                                <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                                المفضلة
                            </h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                {[1, 2, 3].map((item) => (
                                    <div key={item} className="group relative aspect-square rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-all">
                                        <img src={craftPottery} alt="" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                                        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent text-white">
                                            <p className="text-xs font-bold truncate">منتج حرفي رائع</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        {/* Profile Info */}
                        <Card className="border-none bg-heritage-gold/5 shadow-inner">
                            <CardContent className="p-8 text-center">
                                <div className="w-24 h-24 rounded-full bg-white mx-auto mb-4 border-4 border-heritage-gold/20 flex items-center justify-center overflow-hidden">
                                    <div className="text-3xl font-bold text-heritage-gold">{user?.name?.[0] || "U"}</div>
                                </div>
                                <h3 className="text-xl font-bold">{user?.name || "مستخدم"}</h3>
                                <p className="text-sm text-muted-foreground mb-6">{user?.email || "user@example.com"}</p>

                                <div className="space-y-3 text-right">
                                    <div className="flex items-center gap-3 text-sm">
                                        <Package className="w-4 h-4 text-heritage-gold" />
                                        <span>مستوى العضوية: <strong>فضي</strong></span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm">
                                        <Star className="w-4 h-4 text-heritage-gold" />
                                        <span>نقاط الولاء: <strong>450 نقطة</strong></span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm">
                                        <MapPin className="w-4 h-4 text-heritage-gold" />
                                        <span>عنوان الشحن: حي 5 جويلية...</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Loyalty Banner */}
                        <div className="p-6 bg-primary rounded-3xl text-white overflow-hidden relative group cursor-pointer shadow-lg">
                            <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full group-hover:scale-125 transition-transform" />
                            <h4 className="font-bold text-lg mb-2 relative z-10">برنامج سفراء التراث</h4>
                            <p className="text-xs text-white/80 mb-4 relative z-10">اجمع النقاط مع كل عملية شراء واستبدلها بخصومات حصرية.</p>
                            <Button variant="secondary" size="sm" className="w-full font-bold">اكتشف المزيد</Button>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default CustomerDashboard;

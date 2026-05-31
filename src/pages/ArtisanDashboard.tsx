import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import {
    BarChart3,
    Package,
    ShoppingBag,
    Settings,
    PlusCircle,
    Clock,
    CheckCircle2,
    AlertCircle
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";


const ArtisanDashboard = () => {
    const { user } = useAuth();
    const [products, setProducts] = useState<any[]>([]);
    const [stats, setStats] = useState([
        { title: "إجمالي المبيعات", value: "0 د.ج", icon: BarChart3, color: "text-blue-500", bg: "bg-blue-50" },
        { title: "الطلبات النشطة", value: "0", icon: ShoppingBag, color: "text-orange-500", bg: "bg-orange-50" },
        { title: "إجمالي المنتجات", value: "0", icon: Package, color: "text-green-500", bg: "bg-green-50" },
        { title: "التقييم العام", value: "0", icon: CheckCircle2, color: "text-purple-500", bg: "bg-purple-50" }
    ]);

    useEffect(() => {
        if (!user) return;

        // Mock data for products
        const mockProducts = [
            { id: "1", title: "طاجين فخاري", price: 4500, stock: 12, image_url: null },
            { id: "2", title: "إبريق نحاسي", price: 8500, stock: 3, image_url: null },
            { id: "3", title: "حقيبة جلدية", price: 12000, stock: 0, image_url: null }
        ];

        setProducts(mockProducts);
        setStats(prev => prev.map(s => {
            if (s.title === "إجمالي المنتجات") return { ...s, value: mockProducts.length.toString() };
            if (s.title === "إجمالي المبيعات") return { ...s, value: "12,500 د.ج" };
            if (s.title === "الطلبات النشطة") return { ...s, value: "3" };
            if (s.title === "التقييم العام") return { ...s, value: "4.8" };
            return s;
        }));
    }, [user]);

    return (
        <Layout>
            <div className="container mx-auto px-4 py-24">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
                    <div>
                        <h1 className="font-display text-4xl font-bold text-foreground">لوحة الحرفي</h1>
                        <p className="text-muted-foreground mt-2">مرحباً بك مجدداً، {user?.name || "الحرفي"}. إليك ملخص نشاطك اليوم.</p>
                    </div>
                    <Button asChild className="gap-2 h-12 px-6 font-bold">
                        <Link to="/dashboard/artisan/add-product">
                            <PlusCircle className="w-5 h-5" />
                            إضافة منتج جديد
                        </Link>
                    </Button>
                </div>

                {/* Stats Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {stats.map((stat, i) => (
                        <Card key={i} className="border-border/50 shadow-sm">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">
                                    {stat.title}
                                </CardTitle>
                                <div className={`${stat.bg} ${stat.color} p-2 rounded-lg`}>
                                    <stat.icon className="w-4 h-4" />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stat.value}</div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Recent Orders - Keep as Mock for now */}
                    <Card className="lg:col-span-2 border-border/50 shadow-sm">
                        <CardHeader>
                            <div className="flex justify-between items-center">
                                <CardTitle>الطلبات الأخيرة</CardTitle>
                                <Button variant="ghost" size="sm" className="text-primary font-bold">عرض الكل</Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-6">
                                {[
                                    { id: "#ORD-7821", item: "طاجين فخاري", customer: "ياسين ب.", date: "منذ ساعتين", status: "نشط", statusType: "active" },
                                    { id: "#ORD-7819", item: "إبريق نحاسي", customer: "مريم ج.", date: "منذ 5 ساعات", status: "مكتمل", statusType: "completed" },
                                    { id: "#ORD-7815", item: "حقيبة جلدية", customer: "أمين س.", date: "أمس", status: "مكتمل", statusType: "completed" }
                                ].map((order, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                                <ShoppingBag className="w-5 h-5 text-primary" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm">{order.item}</p>
                                                <p className="text-xs text-muted-foreground">{order.customer} • {order.id}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${order.statusType === 'active' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'
                                                }`}>
                                                {order.statusType === 'active' ? <Clock className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}
                                                {order.status}
                                            </div>
                                            <p className="text-[10px] text-muted-foreground mt-1">{order.date}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Quick Actions / Notifications */}
                    <Card className="border-border/50 shadow-sm">
                        <CardHeader>
                            <CardTitle>تنبيهات هامة</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex gap-3 text-red-900">
                                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                <p className="text-xs leading-relaxed">
                                    هناك <strong>3 منتجات</strong> شارفت على نفاذ الكمية. يرجى تحديث المخزون.
                                </p>
                            </div>
                            <div className="p-4 bg-heritage-gold/10 border border-heritage-gold/20 rounded-xl flex gap-3 text-heritage-brown">
                                <Settings className="w-5 h-5 flex-shrink-0" />
                                <p className="text-xs leading-relaxed">
                                    يرجى استكمال بيانات <strong>شهادات الأصالة</strong> لمنتجاتك الثلاثة الأخيرة.
                                </p>
                            </div>
                            <Button variant="outline" className="w-full mt-4">إدارة الإعدادات</Button>
                        </CardContent>
                    </Card>

                    {/* Inventory Management - Use Real Products Data */}
                    <Card className="lg:col-span-3 border-border/50 shadow-sm mt-8">
                        <CardHeader>
                            <CardTitle>إدارة المخزون</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {products.length > 0 ? products.map((item, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 bg-background border border-border/50 rounded-xl">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center font-bold text-xs uppercase overflow-hidden">
                                                {item.image_url ? <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" /> : "IMG"}
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm">{item.title}</p>
                                                <p className="text-xs text-muted-foreground">{item.price} د.ج</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-8">
                                            <div className="text-center">
                                                <p className="text-[10px] text-muted-foreground">الكمية</p>
                                                <p className="font-bold">{item.stock}</p>
                                            </div>
                                            <Badge variant={item.stock > 5 ? 'secondary' : item.stock > 0 ? 'outline' : 'destructive'} className="text-[10px]">
                                                {item.stock > 5 ? 'متوفر' : item.stock > 0 ? 'منخفض' : 'نفذت'}
                                            </Badge>
                                            <Button variant="ghost" size="sm" className="text-primary font-bold">تحديث</Button>
                                        </div>
                                    </div>
                                )) : (
                                    <div className="text-center py-8 text-muted-foreground">
                                        لا توجد منتجات مسجلة حالياً.
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </Layout>
    );
};

export default ArtisanDashboard;

import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import {
    Users,
    ShieldCheck,
    FileCheck2,
    AlertCircle,
    TrendingUp,
    DollarSign,
    Handshake,
    CheckCircle2,
    XCircle,
    Clock,
    PlusCircle,
    Download,
    FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";

const AdminDashboard = () => {
    const { toast } = useToast();
    const { user } = useAuth();
    const [pendingArtisans, setPendingArtisans] = useState<any[]>([]);
    const [pendingProducts, setPendingProducts] = useState<any[]>([]);
    const [pendingResearchers, setPendingResearchers] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Mocking data fetch
        const mockArtisans = [
            { id: "a1", name: "محمود التلمساني", craft: "صناعة الجلود", date: "2024/05/26" },
            { id: "a2", name: "زينب الغردادية", craft: "نسيج الزرابي", date: "2024/05/27" }
        ];
        const mockProducts = [
            { id: "p1", name: "طاجين فخاري منقوش", artisan: "أحمد بن محمد", date: "2024/05/25" },
            { id: "p2", name: "إبريق نحاسي قسنطيني", artisan: "عمر القسنطيني", date: "2024/05/28" }
        ];
        const mockResearchers = [
            { id: "r1", name: "د. سمير كمال", project: "تأريخ الحياكة في الأوراس", date: "2024/05/24" }
        ];

        setPendingArtisans(mockArtisans);
        setPendingProducts(mockProducts);
        setPendingResearchers(mockResearchers);
        setIsLoading(false);
    }, []);

    const handleAction = (type: string, id: string, name: string, action: 'approve' | 'reject') => {
        toast({
            title: action === 'approve' ? "تمت الموافقة" : "تم الرفض",
            description: `${name} - ${action === 'approve' ? 'تم تفعيل الطلب بنجاح' : 'تم رفض الطلب'}.`,
        });

        if (type === 'artisan') setPendingArtisans(prev => prev.filter(a => a.id !== id));
        if (type === 'product') setPendingProducts(prev => prev.filter(p => p.id !== id));
        if (type === 'researcher') setPendingResearchers(prev => prev.filter(r => r.id !== id));
    };

    const stats = [
        { title: "إجمالي الحرفيين", value: "1,240", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
        { title: "المنتجات المنشورة", value: "8,520", icon: FileCheck2, color: "text-green-600", bg: "bg-green-50" },
        { title: "الطلبات النشطة", value: "450", icon: Clock, color: "text-orange-600", bg: "bg-orange-50" },
        { title: "إجمالي الإيرادات", value: "1,250,000 د.ج", icon: DollarSign, color: "text-purple-600", bg: "bg-purple-50" }
    ];

    return (
        <Layout>
            <div className="container mx-auto px-4 py-24">
                <div className="mb-12">
                    <h1 className="font-display text-4xl font-bold text-foreground">لوحة التحكم الإدارية</h1>
                    <p className="text-muted-foreground mt-2">مرحباً {user?.name || "المدير"} • الإشراف الكامل على منصة ديوان الصنعة.</p>
                </div>

                {/* Statistics Panel */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {stats.map((stat, i) => (
                        <Card key={i} className="border-border/50 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground mb-1">{stat.title}</p>
                                        <p className="text-2xl font-bold">{stat.value}</p>
                                    </div>
                                    <div className={`${stat.bg} ${stat.color} p-4 rounded-2xl`}>
                                        <stat.icon className="w-6 h-6" />
                                    </div>
                                </div>
                                <div className="mt-4 flex items-center gap-1 text-[10px] text-green-600 font-bold">
                                    <TrendingUp className="w-3 h-3" />
                                    <span>+12% عن الشهر الماضي</span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <Tabs defaultValue="approvals" className="space-y-8" dir="rtl">
                    <TabsList className="bg-muted/50 p-1 rounded-2xl">
                        <TabsTrigger value="approvals" className="rounded-xl px-6 font-bold">المراجعة والموافقة</TabsTrigger>
                        <TabsTrigger value="certificates" className="rounded-xl px-6 font-bold">شهادات الأصالة</TabsTrigger>
                        <TabsTrigger value="finances" className="rounded-xl px-6 font-bold">العمولات والمدفوعات</TabsTrigger>
                        <TabsTrigger value="partnerships" className="rounded-xl px-6 font-bold">الشراكات والعقود</TabsTrigger>
                    </TabsList>

                    {/* Approvals Tab */}
                    <TabsContent value="approvals" className="space-y-8">
                        <div className="grid lg:grid-cols-3 gap-8">
                            {/* Artisan Signups */}
                            <Card className="lg:col-span-1 border-border/50 shadow-sm">
                                <CardHeader className="border-b bg-muted/20">
                                    <CardTitle className="text-lg flex items-center gap-2">
                                        <Users className="w-5 h-5 text-primary" />
                                        تسجيل الحرفيين ({pendingArtisans.length})
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-4 space-y-4">
                                    {pendingArtisans.map(item => (
                                        <div key={item.id} className="p-4 border rounded-xl bg-background hover:bg-muted/10 transition-colors">
                                            <div className="mb-3">
                                                <p className="font-bold text-sm">{item.name}</p>
                                                <p className="text-xs text-muted-foreground">{item.craft}</p>
                                            </div>
                                            <div className="flex justify-end gap-2">
                                                <Button size="sm" variant="ghost" className="text-red-600 h-8 text-xs" onClick={() => handleAction('artisan', item.id, item.name, 'reject')}>رفض</Button>
                                                <Button size="sm" className="h-8 text-xs" onClick={() => handleAction('artisan', item.id, item.name, 'approve')}>تفعيل</Button>
                                            </div>
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>

                            {/* Product Listings */}
                            <Card className="lg:col-span-1 border-border/50 shadow-sm">
                                <CardHeader className="border-b bg-muted/20">
                                    <CardTitle className="text-lg flex items-center gap-2">
                                        <FileCheck2 className="w-5 h-5 text-primary" />
                                        نشر المنتجات ({pendingProducts.length})
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-4 space-y-4">
                                    {pendingProducts.map(item => (
                                        <div key={item.id} className="p-4 border rounded-xl bg-background hover:bg-muted/10 transition-colors">
                                            <div className="mb-3">
                                                <p className="font-bold text-sm">{item.name}</p>
                                                <p className="text-xs text-muted-foreground">بواسطة: {item.artisan}</p>
                                            </div>
                                            <div className="flex justify-end gap-2">
                                                <Button size="sm" variant="ghost" className="text-red-600 h-8 text-xs" onClick={() => handleAction('product', item.id, item.name, 'reject')}>رفض</Button>
                                                <Button size="sm" className="h-8 text-xs" onClick={() => handleAction('product', item.id, item.name, 'approve')}>نشر</Button>
                                            </div>
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>

                            {/* Researcher Requests */}
                            <Card className="lg:col-span-1 border-border/50 shadow-sm">
                                <CardHeader className="border-b bg-muted/20">
                                    <CardTitle className="text-lg flex items-center gap-2">
                                        <ShieldCheck className="w-5 h-5 text-primary" />
                                        طلبات الباحثين ({pendingResearchers.length})
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-4 space-y-4">
                                    {pendingResearchers.map(item => (
                                        <div key={item.id} className="p-4 border rounded-xl bg-background hover:bg-muted/10 transition-colors">
                                            <div className="mb-3">
                                                <p className="font-bold text-sm">{item.name}</p>
                                                <p className="text-xs text-muted-foreground truncate">{item.project}</p>
                                            </div>
                                            <div className="flex justify-end gap-2">
                                                <Button size="sm" variant="ghost" className="text-red-600 h-8 text-xs" onClick={() => handleAction('researcher', item.id, item.name, 'reject')}>رفض</Button>
                                                <Button size="sm" className="h-8 text-xs" onClick={() => handleAction('researcher', item.id, item.name, 'approve')}>منح وصول</Button>
                                            </div>
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    {/* Certificates Tab */}
                    <TabsContent value="certificates">
                        <Card className="border-border/50 shadow-sm">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <FileText className="w-6 h-6 text-primary" />
                                    توليد وإصدار شهادات الأصالة
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-8 text-center max-w-2xl mx-auto">
                                <div className="border-2 border-dashed border-muted-foreground/20 rounded-[40px] p-12 bg-muted/5">
                                    <PlusCircle className="w-16 h-16 text-muted-foreground/30 mx-auto mb-6" />
                                    <h3 className="text-xl font-bold mb-4">إصدار شهادة جديدة</h3>
                                    <p className="text-muted-foreground mb-8">
                                        قم بمسح كود المنتج أو إدخال رقم الطلبية لتوليد شهادة أصالة رقمية موثوقة مرتبطة ببطاقة الحرفي.
                                    </p>
                                    <div className="flex gap-4 justify-center">
                                        <Button size="lg" className="px-12 font-bold h-14 rounded-2xl">بدء العملية</Button>
                                        <Button variant="outline" size="lg" className="px-12 font-bold h-14 rounded-2xl gap-2">
                                            <Download className="w-5 h-5" />
                                            سجل الشهادات
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Finances Tab */}
                    <TabsContent value="finances">
                        <div className="grid md:grid-cols-2 gap-8">
                            <Card className="border-border/50 shadow-sm">
                                <CardHeader>
                                    <CardTitle>إدارة العمولات</CardTitle>
                                </CardHeader>
                                <CardContent className="p-6">
                                    <div className="space-y-4">
                                        {[
                                            { label: "نسبة عمولة المبيعات", value: "15%" },
                                            { label: "إجمالي العمولات المستحقة", value: "185,000 د.ج" },
                                            { label: "مدفوعات قيد التحويل", value: "32,400 د.ج" }
                                        ].map((item, i) => (
                                            <div key={i} className="flex justify-between items-center p-4 bg-muted/30 rounded-xl">
                                                <span className="text-sm font-medium">{item.label}</span>
                                                <span className="font-bold text-primary">{item.value}</span>
                                            </div>
                                        ))}
                                        <Button className="w-full mt-4 font-bold h-12">تحديث نسب العمولات</Button>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border-border/50 shadow-sm">
                                <CardHeader>
                                    <CardTitle>المدفوعات الأخيرة</CardTitle>
                                </CardHeader>
                                <CardContent className="p-6">
                                    <div className="space-y-3">
                                        {[
                                            { recipient: "أحمد بن زكري", amount: "12,000 د.ج", date: "منذ ساعة", status: "مكتمل" },
                                            { recipient: "تعاونية الزربية", amount: "45,500 د.ج", date: "أمس", status: "بانتظار التأكيد" }
                                        ].map((p, i) => (
                                            <div key={i} className="flex justify-between items-center p-3 border-b last:border-0">
                                                <div>
                                                    <p className="font-bold text-sm">{p.recipient}</p>
                                                    <p className="text-[10px] text-muted-foreground">{p.date}</p>
                                                </div>
                                                <div className="text-left">
                                                    <p className="font-bold text-sm">{p.amount}</p>
                                                    <Badge variant="outline" className="text-[10px] scale-90">{p.status}</Badge>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    {/* Partnerships Tab */}
                    <TabsContent value="partnerships">
                        <Card className="border-border/50 shadow-sm">
                            <CardHeader className="flex flex-row items-center justify-between">
                                <CardTitle className="flex items-center gap-2">
                                    <Handshake className="w-6 h-6 text-primary" />
                                    إدارة الشراكات والعقود المؤسساتية
                                </CardTitle>
                                <Button className="gap-2">
                                    <PlusCircle className="w-4 h-4" />
                                    إضافة عقد شريك
                                </Button>
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {[
                                        { name: "وزارة السياحة والصناعة التقليدية", type: "شراكة استراتيجية", status: "نشط" },
                                        { name: "مؤسسة تراثنا للثقافة والعلوم", type: "عقد توثيق رقمي", status: "نشط" },
                                        { name: "فندق الأوراسي - الجزائر", type: "عقد تزويد حصري", status: "قيد التجديد" }
                                    ].map((partner, i) => (
                                        <div key={i} className="p-6 border rounded-2xl bg-muted/5 hover:border-primary/50 transition-colors">
                                            <div className="w-12 h-12 bg-white rounded-xl mb-4 border flex items-center justify-center font-bold text-primary">
                                                {partner.name[0]}
                                            </div>
                                            <h4 className="font-bold text-sm mb-1">{partner.name}</h4>
                                            <p className="text-[10px] text-muted-foreground mb-4">{partner.type}</p>
                                            <Badge className={partner.status === 'نشط' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}>
                                                {partner.status}
                                            </Badge>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </Layout>
    );
};

export default AdminDashboard;

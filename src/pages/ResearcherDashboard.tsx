import Layout from "@/components/Layout";
import {
    BookOpen,
    Search,
    Download,
    Database,
    FileJson,
    FileSpreadsheet,
    Layers,
    History,
    Archive,
    Filter,
    Plus
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";

const ResearcherDashboard = () => {
    const { toast } = useToast();
    const { user } = useAuth();
    return (
        <Layout>
            <div className="container mx-auto px-4 py-24">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <Badge variant="outline" className="bg-heritage-brown/10 text-heritage-brown border-heritage-brown/20 font-bold">
                                باحث معتمد: {user?.name || "د. باحث"}
                            </Badge>
                        </div>
                        <h1 className="font-display text-4xl font-bold text-foreground">لوحة الباحث الرقمية</h1>
                        <p className="text-muted-foreground mt-2">الوصول المتقدم للأرشيف - {user?.email}</p>
                    </div>
                    <div className="flex gap-3">
                        <Button asChild variant="outline" className="gap-2 font-bold h-12 px-6">
                            <Link to="/dashboard/researcher/request-docs">
                                <Plus className="w-5 h-5" />
                                طلب وثائق خاصة
                            </Link>
                        </Button>
                        <Button className="gap-2 font-bold h-12 px-6">
                            <Download className="w-5 h-5" />
                            تحميل التقرير السنوي
                        </Button>
                    </div>
                </div>

                {/* Search & Stats */}
                <div className="grid lg:grid-cols-4 gap-8 mb-12">
                    {/* Quick Stats */}
                    <div className="lg:col-span-1 space-y-4">
                        {[
                            { label: "سجلات الأرشيف", value: "48,520", icon: Archive, color: "text-heritage-brown" },
                            { label: "عمليات البحث", value: "124", icon: Search, color: "text-blue-500" },
                            { label: "بيانات محملة", value: "1.2 GB", icon: Database, color: "text-green-500" }
                        ].map((stat, i) => (
                            <Card key={i} className="border-border/50 shadow-sm">
                                <CardContent className="p-5 flex items-center justify-between">
                                    <div>
                                        <p className="text-xs font-medium text-muted-foreground">{stat.label}</p>
                                        <p className="text-xl font-bold mt-1">{stat.value}</p>
                                    </div>
                                    <stat.icon className={`w-8 h-8 ${stat.color} opacity-20`} />
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Advanced Search Card */}
                    <Card className="lg:col-span-3 border-none shadow-xl bg-heritage-brown text-white overflow-hidden relative">
                        <div className="absolute right-0 top-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl" />
                        <CardHeader>
                            <CardTitle className="text-2xl font-bold flex items-center gap-3">
                                <Search className="w-6 h-6" />
                                البحث المتقدم في قاعدة البيانات (Dublin Core)
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold opacity-70">الموضوع (Subject)</label>
                                    <Input placeholder="مثال: نسيج، فخار..." className="bg-white/10 border-white/20 text-white placeholder:text-white/40" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold opacity-70">المبدع (Creator)</label>
                                    <Input placeholder="اسم الحرفي أو المنطقة..." className="bg-white/10 border-white/20 text-white placeholder:text-white/40" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold opacity-70">كود ISCO-08</label>
                                    <Input placeholder="7317..." className="bg-white/10 border-white/20 text-white placeholder:text-white/40" />
                                </div>
                            </div>
                            <div className="flex justify-between items-center pt-2">
                                <div className="flex gap-2">
                                    <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 gap-2">
                                        <Filter className="w-4 h-4" />
                                        مرشحات إضافية
                                    </Button>
                                </div>
                                <Button className="bg-white text-heritage-brown hover:bg-heritage-cream font-bold px-10">
                                    ابحث في الأرشيف
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Data Export & Formats */}
                    <Card className="lg:col-span-1 border-border/50 shadow-sm overflow-hidden">
                        <CardHeader className="bg-muted/30">
                            <CardTitle className="text-lg font-bold flex items-center gap-2">
                                <Layers className="w-5 h-5 text-primary" />
                                تصدير البيانات الضخمة
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-6 space-y-6">
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                يمكنك تصدير نتائج البحث أو قواعد بيانات كاملة بتنسيقات متوافقة مع أدوات التحليل الإحصائي والبحث العلمي.
                            </p>
                            <div className="space-y-3">
                                <Button
                                    variant="outline"
                                    className="w-full justify-start gap-4 h-14 group"
                                    onClick={() => {
                                        toast({
                                            title: "جاري تحضير ملف CSV",
                                            description: "سيتم تحميل البيانات فور جهوزيتها خلال ثوانٍ.",
                                        });
                                    }}
                                >
                                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-500 group-hover:text-white transition-colors">
                                        <FileSpreadsheet className="w-5 h-5" />
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-sm">Excel / CSV</p>
                                        <p className="text-[10px] text-muted-foreground">للتحليل الإحصائي</p>
                                    </div>
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full justify-start gap-4 h-14 group"
                                    onClick={() => {
                                        toast({
                                            title: "جاري توليد ملف JSON",
                                            description: "تم إرسال رابط التحميل إلى بريدك الإلكتروني المعتمد.",
                                        });
                                    }}
                                >
                                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-colors">
                                        <FileJson className="w-5 h-5" />
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-sm">JSON / API</p>
                                        <p className="text-[10px] text-muted-foreground">للمطورين والمنصات</p>
                                    </div>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Recent Research History */}
                    <Card className="lg:col-span-2 border-border/50 shadow-sm">
                        <CardHeader className="flex flex-row items-center justify-between pb-4">
                            <CardTitle className="text-lg font-bold flex items-center gap-2">
                                <History className="w-5 h-5 text-primary" />
                                سجل الأبحاث السابقة
                            </CardTitle>
                            <Button variant="ghost" size="sm" className="text-primary font-bold">إفراغ السجل</Button>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {[
                                { query: "تحليل زخارف سيراميك قسنطينة في عهد البايات", date: "24 ماي 2026", results: "12 سجل" },
                                { query: "تقنيات صبغ الجلود في منطقة المدية (1920-1950)", date: "18 ماي 2026", results: "45 سجل" },
                                { query: "قائمة الحرفيين المعتمدين في ولاية تمنراست", date: "15 ماي 2026", results: "32 سجل" }
                            ].map((item, i) => (
                                <div key={i} className="p-4 bg-muted/20 hover:bg-muted/40 rounded-2xl transition-colors cursor-pointer border border-transparent hover:border-primary/20">
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-bold text-sm leading-relaxed">{item.query}</h4>
                                        <span className="text-[10px] text-muted-foreground font-mono">{item.date}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Badge variant="secondary" className="text-[10px]">{item.results}</Badge>
                                        <span className="text-[10px] text-primary font-bold hover:underline">إعادة البحث</span>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </Layout>
    );
};

export default ResearcherDashboard;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    BookOpen,
    FileText,
    Send,
    ArrowRight,
    Info,
    CheckCircle2,
    Clock,
    FileSearch
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Layout from "@/components/Layout";
import { useToast } from "@/hooks/use-toast";


import { useAuth } from "@/hooks/useAuth";

const DocumentationRequestPage = () => {
    const [isLoading, setIsLoading] = useState(false);
    const { user } = useAuth();
    const navigate = useNavigate();
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setIsLoading(true);

        // Mock submission
        setTimeout(() => {
            toast({
                title: "تم إرسال الطلب بنجاح",
                description: "سيقوم فريق الإشراف بمراجعة طلبك وتوفير الوثائق المطلوبة قريباً.",
            });
            setIsLoading(false);
            navigate("/dashboard/researcher");
        }, 1000);
    };

    return (
        <Layout>
            <div className="container mx-auto px-4 py-24 max-w-4xl">
                <div className="flex items-center gap-4 mb-8">
                    <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
                        <ArrowRight className="w-5 h-5" />
                    </Button>
                    <div>
                        <h1 className="font-display text-3xl font-bold text-foreground">طلب وثائق ومخطوطات</h1>
                        <p className="text-muted-foreground mt-1">اطلب الوصول إلى وثائق تاريخية أو بيانات إحصائية غير متوفرة للعموم.</p>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Info Sidebar */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="p-6 bg-heritage-brown text-white rounded-3xl shadow-lg relative overflow-hidden">
                            <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/5 rounded-full" />
                            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                                <Info className="w-5 h-5" />
                                إرشادات الطلب
                            </h3>
                            <ul className="text-xs space-y-3 opacity-90">
                                <li className="flex gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-heritage-gold mt-1 shrink-0" />
                                    <span>حدد الفترة الزمنية والولاية بدقة.</span>
                                </li>
                                <li className="flex gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-heritage-gold mt-1 shrink-0" />
                                    <span>اذكر الغرض البحثي من الطلب.</span>
                                </li>
                                <li className="flex gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-heritage-gold mt-1 shrink-0" />
                                    <span>ستصلك الردود عبر بريدك الإلكتروني المعتمد.</span>
                                </li>
                            </ul>
                        </div>

                        <div className="space-y-4">
                            <h4 className="font-bold text-sm px-2">الطلبات الأخيرة</h4>
                            {[
                                { title: "إحصائيات حرفيي النحاس 1990", status: "قيد المراجعة", icon: Clock, color: "text-orange-500" },
                                { title: "مخطوطات زخارف بني يني", status: "تمت الموافقة", icon: CheckCircle2, color: "text-green-500" }
                            ].map((req, i) => (
                                <div key={i} className="p-4 bg-muted/30 rounded-2xl border border-border/50 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className={`p-2 rounded-lg bg-background ${req.color}`}>
                                            <FileSearch className="w-4 h-4" />
                                        </div>
                                        <p className="text-xs font-bold truncate max-w-[120px]">{req.title}</p>
                                    </div>
                                    <req.icon className={`w-4 h-4 ${req.color}`} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Request Form */}
                    <div className="lg:col-span-2">
                        <Card className="border-none shadow-xl">
                            <CardContent className="p-8 space-y-6">
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="type" className="font-bold">نوع الوثائق المطلوبة</Label>
                                        <Select required>
                                            <SelectTrigger id="type" className="h-12 rounded-xl">
                                                <SelectValue placeholder="اختر النوع..." />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="historical">مخطوطات تاريخية</SelectItem>
                                                <SelectItem value="stats">بيانات إحصائية</SelectItem>
                                                <SelectItem value="media">صور وفيديوهات نادرة</SelectItem>
                                                <SelectItem value="other">أخرى</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="subject" className="font-bold">موضوع البحث / الغرض</Label>
                                        <Input id="subject" placeholder="مثال: دراسة تطور الأنماط الهندسية في الفخار" required className="h-12 rounded-xl" />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="details" className="font-bold">تفاصيل إضافية</Label>
                                        <Textarea
                                            id="details"
                                            placeholder="يرجى كتابة أسماء المخطوطات أو نوع البيانات بدقة..."
                                            className="min-h-[150px] rounded-2xl"
                                            required
                                        />
                                    </div>

                                    <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl flex gap-3 text-blue-900">
                                        <BookOpen className="w-5 h-5 flex-shrink-0" />
                                        <p className="text-[10px] leading-relaxed">
                                            بصفتك باحثاً معتمداً، سيتم منحك وصولاً خاصاً وفقاً لسياسة حماية التراث والبيانات الوطنية.
                                        </p>
                                    </div>

                                    <Button type="submit" disabled={isLoading} className="w-full h-14 text-lg font-bold gap-2 rounded-2xl">
                                        {isLoading ? "جاري الإرسال..." : (
                                            <>
                                                <Send className="w-5 h-5" />
                                                إرسال طلب الوثائق
                                            </>
                                        )}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

// Internal Card components
const Card = ({ children, className }: { children: React.ReactNode, className?: string }) => (
    <div className={`bg-background rounded-3xl border border-border overflow-hidden ${className}`}>{children}</div>
);
const CardContent = ({ children, className }: { children: React.ReactNode, className?: string }) => (
    <div className={`p-6 ${className}`}>{children}</div>
);

export default DocumentationRequestPage;

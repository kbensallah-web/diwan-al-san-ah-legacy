import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Package,
    Upload,
    ArrowRight,
    Plus,
    Info,
    ShieldCheck,
    Tag,
    DollarSign,
    Image as ImageIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Layout from "@/components/Layout";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";


const AddProductPage = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [crafts, setCrafts] = useState<any[]>([]);
    const [selectedCraftId, setSelectedCraftId] = useState<string>("");
    const navigate = useNavigate();
    const { toast } = useToast();
    const { user } = useAuth();

    useState(() => {
        // Mock crafts
        setCrafts([
            { id: "1", title: "فخار", category: "قروي" },
            { id: "2", title: "نسيج", category: "تقليدي" },
            { id: "3", title: "نحاس", category: "حضري" }
        ]);
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setIsLoading(true);

        // Mock submission
        setTimeout(() => {
            toast({
                title: "تم إضافة المنتج بنجاح",
                description: "المنتج الآن قيد المراجعة من طرف فريق الإشراف.",
            });
            setIsLoading(false);
            navigate("/dashboard/artisan");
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
                        <h1 className="font-display text-3xl font-bold text-foreground">إضافة منتج جديد</h1>
                        <p className="text-muted-foreground mt-1">أدخل تفاصيل منتجك الحرفي ليظهر في السوق.</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
                    {/* Media Upload */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="space-y-4">
                            <Label className="text-lg font-bold">صور المنتج</Label>
                            <div className="aspect-square border-2 border-dashed border-border rounded-3xl flex flex-col items-center justify-center p-8 bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer group">
                                <Upload className="w-10 h-10 text-muted-foreground group-hover:text-primary mb-4 transition-colors" />
                                <p className="text-sm font-medium text-center">انقر لرفع الصورة الرئيسية</p>
                                <p className="text-xs text-muted-foreground mt-2">JPG, PNG بحد أقصى 5MB</p>
                            </div>
                            <div className="grid grid-cols-3 gap-3">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="aspect-square border border-dashed border-border rounded-xl flex items-center justify-center bg-muted/20 hover:bg-muted/40 cursor-pointer">
                                        <Plus className="w-5 h-5 text-muted-foreground" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10 space-y-3">
                            <h4 className="font-bold text-sm flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4 text-primary" />
                                شهادة الأصالة (Auto-gen)
                            </h4>
                            <p className="text-[10px] text-muted-foreground leading-relaxed">
                                سيتم توليد شهادة أصالة رقمية فريدة لهذا المنتج فور موافقة الإدارة على النشر.
                            </p>
                        </div>
                    </div>

                    {/* Product Details */}
                    <div className="lg:col-span-2 space-y-8">
                        <Card className="border-none shadow-lg">
                            <CardContent className="p-8 space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="title" className="font-bold">اسم المنتج</Label>
                                    <Input id="title" placeholder="مثال: طاجين فخاري مزخرف" required className="h-12" />
                                </div>

                                <div className="grid md:grid-cols-1 gap-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="craft" className="font-bold">الحرفة / الفئة</Label>
                                        <Select required onValueChange={setSelectedCraftId}>
                                            <SelectTrigger id="craft" className="h-12">
                                                <SelectValue placeholder="اختر الحرفة..." />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {crafts.map(c => (
                                                    <SelectItem key={c.id} value={c.id}>{c.title} ({c.category})</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="price" className="font-bold">السعر (د.ج)</Label>
                                        <div className="relative">
                                            <Input id="price" type="number" placeholder="0.00" required className="h-12 pr-10" />
                                            <DollarSign className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="stock" className="font-bold">الكمية المتاحة</Label>
                                        <Input id="stock" type="number" placeholder="10" required className="h-12" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="description" className="font-bold">وصف المنتج</Label>
                                    <Textarea
                                        id="description"
                                        placeholder="اشرح تفاصيل المنتج، المواد المستخدمة، والتقنيات الحرفية..."
                                        className="min-h-[150px] rounded-2xl"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="materials" className="font-bold">المواد الأساسية</Label>
                                    <Input id="materials" placeholder="مثال: طين، أصباغ طبيعية، صوف..." className="h-12" />
                                </div>
                            </CardContent>
                        </Card>

                        <div className="flex gap-4">
                            <Button type="submit" disabled={isLoading} className="flex-1 h-14 text-lg font-bold gap-2">
                                {isLoading ? "جاري الإضافة..." : (
                                    <>
                                        <Plus className="w-5 h-5" />
                                        نشر المنتج
                                    </>
                                )}
                            </Button>
                            <Button type="button" variant="outline" onClick={() => navigate(-1)} className="h-14 px-8 text-lg">
                                إلغاء
                            </Button>
                        </div>
                    </div>
                </form>
            </div>
        </Layout>
    );
};

// Internal Card components to avoid extra imports if they are small
const Card = ({ children, className }: { children: React.ReactNode, className?: string }) => (
    <div className={`bg-background rounded-3xl border border-border overflow-hidden ${className}`}>{children}</div>
);
const CardContent = ({ children, className }: { children: React.ReactNode, className?: string }) => (
    <div className={`p-6 ${className}`}>{children}</div>
);

export default AddProductPage;

import { useParams, Link } from "react-router-dom";
import {
    ArrowRight,
    MapPin,
    ShieldCheck,
    ShoppingCart,
    Heart,
    Share2,
    Info,
    Clock,
    History,
    Award
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Layout from "@/components/Layout";
import { useToast } from "@/hooks/use-toast";
import craftPottery from "@/assets/craft-pottery.jpg";
import craftWeaving from "@/assets/craft-weaving.jpg";
import craftCopper from "@/assets/craft-copper.jpg";
import craftLeather from "@/assets/craft-leather.jpg";

// Mock data for products (in a real app, this would come from an API or shared data file)
const allProducts = [
    {
        id: "1",
        title: "طاجين فخاري مزخرف",
        price: 4500,
        image: craftPottery,
        artisan: "الحاج محمد",
        region: "تيزي وزو",
        category: "فخار",
        description: "طاجين فخاري مصنوع يدوياً من طين تيزي وزو النقي، مزخرف بنقوش أمازيغية تقليدية تعكس عمق التراث الجزائري. يتميز بقدرته العالية على توزيع الحرارة والحفاظ على نكهة الطعام الأصيلة.",
        materials: ["طين طبيعي", "أصباغ نباتية", "مادة زجاجية طبيعية"],
        dimensions: "30 سم (قطر) × 20 سم (ارتفاع)",
        weight: "2.5 كجم",
        authenticityId: "DSA-2025-00123",
        stock: 5,
        process: "تم التشكيل على الدولاب اليدوي، ثم التجفيف تحت أشعة الشمس، يليه الحرق في الفرن التقليدي المشتعل بالحطب لمدة 12 ساعة."
    },
    {
        id: "2",
        title: "زربية تقليدية أمازيغية",
        price: 35000,
        image: craftWeaving,
        artisan: "فاطمة بنت علي",
        region: "غرداية",
        category: "نسيج",
        description: "زربية منسوجة يدوياً من صوف الغنم النقي، تضم رموزاً أمازيغية تحكي قصصاً من وادي ميزاب. استغرق العمل عليها أكثر من شهرين من الجهد المتواصل.",
        materials: ["صوف غنم", "ألوان طبيعية"],
        dimensions: "200 سم × 150 سم",
        weight: "4 كجم",
        authenticityId: "DSA-2025-00124",
        stock: 1,
        process: "غزل الصوف يدوياً، صباغة الأصواف بمواد مستخلصة من الأعشاب، ثم النسج على المنسج العمودي التقليدي."
    }
    // ... more products can be added
];

const ProductDetailPage = () => {
    const { id } = useParams();
    const { toast } = useToast();

    // Find product by ID or default to first one for demo
    const product = allProducts.find(p => p.id === id) || allProducts[0];

    const handleAddToCart = () => {
        toast({
            title: "تمت الإضافة للسلة",
            description: `${product.title} تمت إضافته إلى سلة التسوق الخاصة بك.`,
        });
    };

    return (
        <Layout>
            <div className="container mx-auto px-4 py-24">
                {/* Breadcrumbs */}
                <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
                    <Link to="/" className="hover:text-primary">الرئيسية</Link>
                    <ArrowRight className="w-4 h-4" />
                    <Link to="/marketplace" className="hover:text-primary">سوق الحرفيين</Link>
                    <ArrowRight className="w-4 h-4" />
                    <span className="text-foreground font-medium truncate">{product.title}</span>
                </nav>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Image Gallery */}
                    <div className="space-y-4">
                        <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-heritage-cream/50 bg-muted">
                            <img
                                src={product.image}
                                alt={product.title}
                                className="w-full h-full object-cover transition-transform hover:scale-105 duration-700"
                            />
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="aspect-square rounded-xl overflow-hidden border-2 border-border hover:border-primary cursor-pointer transition-colors">
                                    <img src={product.image} alt="" className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="space-y-8 animate-fade-in">
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 text-xs px-3 py-1 font-bold">
                                    {product.category}
                                </Badge>
                                <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
                                    <MapPin className="w-4 h-4" />
                                    {product.region}
                                </div>
                            </div>
                            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
                                {product.title}
                            </h1>
                            <div className="flex items-center gap-4 text-muted-foreground">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center font-bold text-xs">
                                        {product.artisan.charAt(0)}
                                    </div>
                                    <span className="text-sm font-medium">بواسطة <span className="text-foreground">{product.artisan}</span></span>
                                </div>
                                <Separator orientation="vertical" className="h-4" />
                                <div className="flex items-center gap-1.5 text-sm">
                                    <Clock className="w-4 h-4" />
                                    <span>متوفر: {product.stock} قطع</span>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 rounded-2xl bg-secondary/50 border border-primary/10 space-y-4">
                            <div className="flex items-baseline gap-2">
                                <span className="text-3xl font-display font-bold text-primary">
                                    {product.price.toLocaleString('ar-DZ')}
                                </span>
                                <span className="text-lg font-medium text-primary/70">د.ج</span>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <Button onClick={handleAddToCart} className="h-12 text-lg font-bold gap-2 flex-1">
                                    <ShoppingCart className="w-5 h-5" />
                                    أضف للسلة
                                </Button>
                                <Button variant="outline" className="h-12 gap-2">
                                    <Heart className="w-5 h-5" />
                                    المفضلة
                                </Button>
                            </div>
                            <Button variant="ghost" className="w-full gap-2 text-muted-foreground hover:text-primary">
                                <Share2 className="w-4 h-4" />
                                مشاركة المنتج
                            </Button>
                        </div>

                        {/* Authenticity Certificate Preview */}
                        <div className="p-6 rounded-2xl border-2 border-dashed border-heritage-gold/30 bg-heritage-gold/5 space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-xl bg-heritage-gold/20 flex items-center justify-center">
                                        <ShieldCheck className="w-6 h-6 text-heritage-gold" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-foreground">شهادة الأصالة الرقمية</h3>
                                        <p className="text-xs text-muted-foreground">هذا المنتج يحمل رقم توثيق فريد</p>
                                    </div>
                                </div>
                                <Link to={`/verify/${product.authenticityId}`}>
                                    <Button variant="outline" size="sm" className="border-heritage-gold text-heritage-gold hover:bg-heritage-gold hover:text-white">
                                        تحقق
                                    </Button>
                                </Link>
                            </div>
                            <div className="flex items-center justify-between py-3 px-4 bg-background/50 rounded-lg border border-heritage-gold/10">
                                <span className="text-xs font-mono text-muted-foreground">رقم الشهادة:</span>
                                <span className="text-sm font-mono font-bold text-heritage-gold">{product.authenticityId}</span>
                            </div>
                        </div>

                        {/* Tabs for Details */}
                        <Tabs defaultValue="description" className="w-full">
                            <TabsList className="w-full grid grid-cols-3 bg-muted/50 rounded-xl">
                                <TabsTrigger value="description" className="gap-2">
                                    <Info className="w-4 h-4" />
                                    الوصف
                                </TabsTrigger>
                                <TabsTrigger value="process" className="gap-2">
                                    <History className="w-4 h-4" />
                                    الصناعة
                                </TabsTrigger>
                                <TabsTrigger value="specs" className="gap-2">
                                    <Award className="w-4 h-4" />
                                    المواصفات
                                </TabsTrigger>
                            </TabsList>
                            <div className="py-6">
                                <TabsContent value="description" className="animate-fade-in">
                                    <p className="text-muted-foreground leading-relaxed text-lg">
                                        {product.description}
                                    </p>
                                </TabsContent>
                                <TabsContent value="process" className="animate-fade-in space-y-4">
                                    <h4 className="font-bold text-foreground">طريقة العمل:</h4>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {product.process}
                                    </p>
                                </TabsContent>
                                <TabsContent value="specs" className="animate-fade-in">
                                    <div className="grid grid-cols-2 gap-y-4">
                                        <div className="space-y-1">
                                            <span className="text-xs text-muted-foreground">المواد المستخدمة:</span>
                                            <p className="font-medium">{product.materials.join('، ')}</p>
                                        </div>
                                        <div className="space-y-1">
                                            <span className="text-xs text-muted-foreground">الأبعاد:</span>
                                            <p className="font-medium">{product.dimensions}</p>
                                        </div>
                                        <div className="space-y-1">
                                            <span className="text-xs text-muted-foreground">الوزن:</span>
                                            <p className="font-medium">{product.weight}</p>
                                        </div>
                                        <div className="space-y-1">
                                            <span className="text-xs text-muted-foreground">بلد المنشأ:</span>
                                            <p className="font-medium">الجزائر ({product.region})</p>
                                        </div>
                                    </div>
                                </TabsContent>
                            </div>
                        </Tabs>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default ProductDetailPage;

import { Link } from "react-router-dom";
import {
    ShoppingBag,
    Trash2,
    Plus,
    Minus,
    ArrowRight,
    CreditCard,
    Truck,
    ShieldCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Layout from "@/components/Layout";
import craftPottery from "@/assets/craft-pottery.jpg";

// Mock cart items
const cartItems = [
    {
        id: "1",
        title: "طاجين فخاري مزخرف",
        price: 4500,
        image: craftPottery,
        artisan: "الحاج محمد",
        quantity: 1
    }
];

const CartPage = () => {
    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const delivery = 600;
    const total = subtotal + delivery;

    return (
        <Layout>
            <div className="container mx-auto px-4 py-24">
                <h1 className="font-display text-4xl font-bold mb-12">سلة التسوق</h1>

                {cartItems.length > 0 ? (
                    <div className="grid lg:grid-cols-3 gap-12">
                        {/* Items List */}
                        <div className="lg:col-span-2 space-y-6">
                            {cartItems.map((item) => (
                                <div key={item.id} className="flex flex-col sm:flex-row gap-6 p-6 bg-background rounded-3xl border border-border shadow-sm hover:shadow-md transition-shadow">
                                    <div className="w-full sm:w-32 aspect-square rounded-2xl overflow-hidden bg-muted">
                                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1 flex flex-col justify-between">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                                                <p className="text-sm text-muted-foreground">بواسطة {item.artisan}</p>
                                            </div>
                                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-red-500">
                                                <Trash2 className="w-5 h-5" />
                                            </Button>
                                        </div>

                                        <div className="flex justify-between items-end mt-4">
                                            <div className="flex items-center gap-4 bg-muted/50 rounded-lg p-1">
                                                <Button variant="ghost" size="icon" className="w-8 h-8 rounded-md">
                                                    <Minus className="w-4 h-4" />
                                                </Button>
                                                <span className="font-bold w-4 text-center">{item.quantity}</span>
                                                <Button variant="ghost" size="icon" className="w-8 h-8 rounded-md">
                                                    <Plus className="w-4 h-4" />
                                                </Button>
                                            </div>
                                            <div className="text-xl font-bold text-primary">
                                                {(item.price * item.quantity).toLocaleString('ar-DZ')} د.ج
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <Link to="/marketplace">
                                <Button variant="link" className="mt-4 gap-2 text-primary">
                                    <ArrowRight className="w-4 h-4" />
                                    مواصلة التسوق
                                </Button>
                            </Link>
                        </div>

                        {/* Summary */}
                        <div className="space-y-6">
                            <div className="p-8 bg-secondary/30 rounded-3xl border border-primary/10 sticky top-28">
                                <h2 className="text-2xl font-bold mb-6">ملخص الطلب</h2>

                                <div className="space-y-4">
                                    <div className="flex justify-between text-muted-foreground">
                                        <span>المجموع الفرعي</span>
                                        <span>{subtotal.toLocaleString('ar-DZ')} د.ج</span>
                                    </div>
                                    <div className="flex justify-between text-muted-foreground">
                                        <span>مصاريف التوصيل</span>
                                        <span>{delivery.toLocaleString('ar-DZ')} د.ج</span>
                                    </div>
                                    <Separator />
                                    <div className="flex justify-between text-xl font-bold text-foreground">
                                        <span>الإجمالي</span>
                                        <span className="text-primary">{total.toLocaleString('ar-DZ')} د.ج</span>
                                    </div>
                                </div>

                                <div className="mt-8 space-y-4">
                                    <Button className="w-full h-14 text-lg font-bold gap-2">
                                        <CreditCard className="w-5 h-5" />
                                        إتمام الشراء
                                    </Button>
                                    <div className="flex flex-col gap-3">
                                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                            <Truck className="w-4 h-4 text-primary" />
                                            <span>توصيل سريع لـ 58 ولاية</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                            <ShieldCheck className="w-4 h-4 text-heritage-gold" />
                                            <span>جميع المنتجات مضمونة وبشهادة أصالة</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Payment Methods */}
                                <div className="mt-8">
                                    <p className="text-xs font-bold text-muted-foreground uppercase mb-3">وسائل الدفع المتاحة</p>
                                    <div className="flex gap-2">
                                        <div className="px-3 py-1 bg-muted rounded text-[10px] font-bold">الدفع عند الاستلام</div>
                                        <div className="px-3 py-1 bg-muted rounded text-[10px] font-bold">بريدي موب</div>
                                        <div className="px-3 py-1 bg-muted rounded text-[10px] font-bold">البطاقة الذهبية</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-24 bg-muted/20 rounded-3xl border-2 border-dashed">
                        <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                            <ShoppingBag className="w-10 h-10 text-muted-foreground opacity-50" />
                        </div>
                        <h2 className="text-2xl font-bold mb-2">سلتك فارغة</h2>
                        <p className="text-muted-foreground mb-8">لم تقم بإضافة أي منتجات إلى سلتك بعد</p>
                        <Link to="/marketplace">
                            <Button size="lg">ابدأ التسوق الآن</Button>
                        </Link>
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default CartPage;

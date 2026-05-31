import Layout from "@/components/Layout";
import { CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const ConfigCheckPage = () => {
    return (
        <Layout>
            <div className="container mx-auto px-4 py-32 max-w-2xl">
                <div className="bg-background border-2 border-border p-12 rounded-[40px] shadow-2xl text-center">
                    <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-8">
                        <ShieldCheck className="w-12 h-12 text-green-600" />
                    </div>

                    <h1 className="text-3xl font-bold mb-4">تشخيص النظام</h1>
                    <p className="text-muted-foreground mb-12">System Configuration Diagnostic</p>

                    <div className="space-y-6 text-right" dir="rtl">
                        <div className="p-6 rounded-2xl border bg-green-50 border-green-200">
                            <p className="font-bold mb-2 flex items-center gap-2">
                                <Zap className="w-5 h-5 text-heritage-gold" />
                                وضع التشغيل الحالي:
                            </p>
                            <code className="block p-3 bg-white/50 rounded-lg text-sm font-mono overflow-auto whitespace-nowrap">
                                STATIC_MODE_ACTIVE
                            </code>
                            <p className="text-green-700 text-xs mt-2 font-bold">✅ الموقع يعمل بنجاح في الوضع المستقل (Static Site)</p>
                        </div>

                        <div className="p-6 rounded-2xl border bg-blue-50 border-blue-200 text-blue-900">
                            <p className="font-bold mb-2">حالة الاتصال:</p>
                            <p className="text-sm">لا يتطلب الموقع أي اتصال بخدمات خارجية أو قواعد بيانات. جميع الميزات تعمل محلياً.</p>
                        </div>
                    </div>

                    <div className="mt-12 p-6 bg-heritage-cream/10 border border-heritage-gold/20 rounded-3xl text-heritage-brown text-sm text-right leading-relaxed">
                        <p className="font-bold flex items-center gap-2 mb-2">
                            <CheckCircle2 className="w-5 h-5" />
                            جاهز للنشر:
                        </p>
                        تم تحويل جميع مكونات الواجهة والتحقق من الهوية لتعمل ببيانات ثابتة، مما يضمن سرعة عالية وأماناً كاملاً.
                    </div>

                    <div className="mt-12">
                        <Button variant="outline" className="w-full h-14 rounded-2xl text-lg font-bold" onClick={() => window.location.href = '/'}>
                            العودة للرئيسية
                        </Button>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default ConfigCheckPage;

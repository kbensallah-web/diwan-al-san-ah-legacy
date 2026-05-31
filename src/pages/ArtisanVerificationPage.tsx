import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    FileText,
    Upload,
    CheckCircle2,
    ArrowRight,
    ArrowLeft,
    ShieldCheck,
    Info,
    PenTool,
    AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import Layout from "@/components/Layout";
import { useToast } from "@/hooks/use-toast";

const ArtisanVerificationPage = () => {
    const [step, setStep] = useState(1);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadedFile, setUploadedFile] = useState<string | null>(null);
    const [hasSigned, setHasSigned] = useState(false);
    const navigate = useNavigate();
    const { toast } = useToast();

    const handleFileUpload = () => {
        setIsUploading(true);
        setTimeout(() => {
            setIsUploading(false);
            setUploadedFile("id_document_sample.pdf");
            toast({
                title: "تم رفع الملف",
                description: "تم رفع وثيقة الهوية بنجاح.",
            });
        }, 1500);
    };

    const handleComplete = () => {
        toast({
            title: "تم إرسال طلب التوثيق",
            description: "سيقوم فريق الإشراف بمراجعة طلبك خلال 48 ساعة.",
        });
        navigate("/dashboard/artisan");
    };

    const progress = (step / 3) * 100;

    return (
        <Layout>
            <div className="min-h-screen py-24 bg-secondary/10 flex items-center justify-center">
                <div className="container max-w-3xl px-4">
                    <div className="bg-background rounded-3xl shadow-xl border border-border overflow-hidden">
                        {/* Header / Progress */}
                        <div className="p-8 border-b border-border bg-muted/30">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h1 className="font-display text-2xl font-bold">توثيق هاتف الحرفي</h1>
                                    <p className="text-sm text-muted-foreground mt-1">خطوات بسيطة لتفعيل متجرك والبدء في البيع</p>
                                </div>
                                <div className="text-right">
                                    <span className="text-sm font-bold text-primary">الخطوة {step} من 3</span>
                                    <p className="text-xs text-muted-foreground">{
                                        step === 1 ? "المعلومات المهنية" :
                                            step === 2 ? "إثبات الهوية" : "الموافقة المستنيرة"
                                    }</p>
                                </div>
                            </div>
                            <Progress value={progress} className="h-2 bg-primary/10" />
                        </div>

                        {/* Content Area */}
                        <div className="p-8 md:p-12 min-h-[400px]">
                            {/* Step 1: Professional Info */}
                            {step === 1 && (
                                <div className="animate-fade-in space-y-8">
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="space-y-4">
                                            <h3 className="font-bold flex items-center gap-2">
                                                <PenTool className="w-5 h-5 text-primary" />
                                                تفاصيل الحرفة
                                            </h3>
                                            <div className="space-y-4">
                                                <div className="space-y-2">
                                                    <Label>نوع الحرفة / الصنعة</Label>
                                                    <select className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                                                        <option>اختر الحرفة...</option>
                                                        <option>صناعة الفخار</option>
                                                        <option>النسيج التقليدي</option>
                                                        <option>النقش على النحاس</option>
                                                        <option>صناعة الجلود</option>
                                                        <option>الحلي والمجوهرات</option>
                                                    </select>
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>سنوات الخبرة</Label>
                                                    <select className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background">
                                                        <option>أقل من 5 سنوات</option>
                                                        <option>5 - 10 سنوات</option>
                                                        <option>10 - 20 سنة</option>
                                                        <option>أكثر من 20 سنة</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <h3 className="font-bold flex items-center gap-2">
                                                <Info className="w-5 h-5 text-primary" />
                                                نبذة تعريفية
                                            </h3>
                                            <div className="space-y-2">
                                                <Label>عن عملك وأسلوبك</Label>
                                                <textarea
                                                    className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                                                    placeholder="اكتب نبذة مختصرة عن حرفتك والتقنيات التي تستخدمها..."
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10 flex gap-4 text-sm leading-relaxed">
                                        <AlertCircle className="w-5 h-5 text-primary flex-shrink-0" />
                                        <p>هذه المعلومات ستظهر في ملفك الشخصي العام للزبائن. يرجى كتابتها بدقة لتعزيز ثقة المشترين في عملك.</p>
                                    </div>
                                </div>
                            )}

                            {/* Step 2: ID Document Upload */}
                            {step === 2 && (
                                <div className="animate-fade-in space-y-8 flex flex-col items-center py-8">
                                    <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
                                        <Upload className="w-10 h-10 text-muted-foreground" />
                                    </div>
                                    <div className="text-center max-w-sm">
                                        <h3 className="text-xl font-bold mb-2">رفع وثيقة الهوية</h3>
                                        <p className="text-sm text-muted-foreground">
                                            يرجى رفع صورة واضحة لبطاقة التعريف الوطنية أو رخصة السياقة لتأكيد هوية الحرفي.
                                        </p>
                                    </div>

                                    <div className="w-full max-w-md">
                                        {uploadedFile ? (
                                            <div className="p-6 border-2 border-primary border-dashed rounded-3xl bg-primary/5 flex items-center justify-between">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                                                        <FileText className="w-6 h-6 text-white" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold">{uploadedFile}</p>
                                                        <p className="text-xs text-muted-foreground">تم الرفع بنجاح</p>
                                                    </div>
                                                </div>
                                                <Button variant="ghost" className="text-red-500 hover:text-red-600 hover:bg-red-50" onClick={() => setUploadedFile(null)}>حذف</Button>
                                            </div>
                                        ) : (
                                            <div
                                                className="p-12 border-2 border-muted border-dashed rounded-3xl hover:border-primary/50 transition-colors cursor-pointer group text-center"
                                                onClick={handleFileUpload}
                                            >
                                                <Upload className="w-10 h-10 text-muted-foreground group-hover:text-primary mx-auto mb-4 transition-colors" />
                                                <p className="text-sm font-medium">اسحب الملف هنا أو انقر للإختيار</p>
                                                <p className="text-xs text-muted-foreground mt-1">يُقبل PDF, JPG, PNG (بحد أقصى 10 ميجابايت)</p>
                                                <Button variant="outline" className="mt-6" disabled={isUploading}>
                                                    {isUploading ? "جاري الرفع..." : "إختر ملف"}
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Step 3: Consent */}
                            {step === 3 && (
                                <div className="animate-fade-in space-y-8">
                                    <div className="flex items-center gap-3">
                                        <ShieldCheck className="w-8 h-8 text-heritage-gold" />
                                        <h3 className="text-xl font-bold">نموذج الموافقة المستنيرة</h3>
                                    </div>

                                    <div className="p-8 bg-muted/30 rounded-3xl border border-border h-64 overflow-y-auto text-sm leading-relaxed text-muted-foreground space-y-4 font-display">
                                        <h4 className="font-bold text-foreground">اتفاقية توثيق الحرفة التقليدية</h4>
                                        <p>أنا الموقع أدناه بصفتي حرفياً، أعطي موافقتي الصريحة لمنصة "ديوان الصنعة" للقيام بما يلي:</p>
                                        <ul className="list-disc pr-6 space-y-2">
                                            <li>توثيق وحفظ المعلومات المتعلقة بمهارتي الحرفية ومنتجاتي في الأرشيف الرقمي للمنصة.</li>
                                            <li>استخدام الصور والفيديوهات المقدمة لأغراض الترويج للتراث الثقافي الجزائري.</li>
                                            <li>عرض منتجاتي للبيع عبر المنصة مع الالتزام بمعايير الجودة والأصالة.</li>
                                        </ul>
                                        <p>أقر بأن جميع المعلومات والوثائق المقدمة صحيحة وتخصني شخصياً، وأتحمل المسؤولية القانونية الكاملة عن أي تضليل أو انتحال للشخصية.</p>
                                        <p>كما أوافق على شروط العمولة والبيع الموضحة في وثيقة المواصفات التقنية للمنصة.</p>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex items-start gap-3 p-4 bg-heritage-gold/5 rounded-2xl border border-heritage-gold/10">
                                            <Checkbox
                                                id="consent"
                                                checked={hasSigned}
                                                onCheckedChange={(checked) => setHasSigned(checked as boolean)}
                                                className="mt-1"
                                            />
                                            <Label htmlFor="consent" className="text-sm font-medium leading-relaxed cursor-pointer">
                                                أقر بأنني قرأت وفهمت نموذج الموافقة المستنيرة وأوافق على جميع ما ورد فيه من شروط وأحكام.
                                            </Label>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Actions */}
                        <div className="p-8 bg-muted/30 border-t border-border flex items-center justify-between">
                            <Button
                                variant="ghost"
                                onClick={() => setStep(step - 1)}
                                disabled={step === 1}
                                className="gap-2"
                            >
                                <ArrowRight className="w-4 h-4" />
                                السابق
                            </Button>

                            {step < 3 ? (
                                <Button
                                    onClick={() => setStep(step + 1)}
                                    disabled={step === 2 && !uploadedFile}
                                    className="gap-2 px-8 font-bold"
                                >
                                    التالي
                                    <ArrowLeft className="w-4 h-4" />
                                </Button>
                            ) : (
                                <Button
                                    onClick={handleComplete}
                                    disabled={!hasSigned}
                                    className="gap-2 px-8 font-bold bg-primary hover:bg-primary/90"
                                >
                                    <CheckCircle2 className="w-4 h-4" />
                                    إكمال التوثيق
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default ArtisanVerificationPage;

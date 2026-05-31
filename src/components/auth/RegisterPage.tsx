import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/useLanguage";
import { useAuth } from "@/hooks/useAuth";
import logoImage from "@/assets/logo.png";
import LanguageToggle from "../common/LanguageToggle";
import UserTypeSelector, { UserType } from "./UserTypeSelector";
import InputField from "./InputField";

const RegisterPage = () => {
    const { lang, toggleLang, t, isRtl } = useLanguage();
    const { register } = useAuth();
    const [role, setRole] = useState<UserType | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();
    const { toast } = useToast();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        const form = e.target as HTMLFormElement;
        const fullName = (form.querySelector('#reg-name') as HTMLInputElement).value;
        const email = (form.querySelector('#reg-email') as HTMLInputElement).value;
        const password = (form.querySelector('#reg-pass') as HTMLInputElement).value;
        const confirmPass = (form.querySelector('#reg-confirm') as HTMLInputElement).value;

        if (password !== confirmPass) {
            toast({
                title: "خطأ",
                description: "كلمات المرور غير متطابقة",
                variant: "destructive"
            });
            setIsLoading(false);
            return;
        }

        try {
            await register(email, password, fullName, (role || "customer") as any);
            toast({ title: "تم إنشاء الحساب!", description: "مرحباً بك في ديوان الصنعة" });
            navigate("/");
        } catch (error: any) {
            toast({
                title: "خطأ في التسجيل",
                description: error.message,
                variant: "destructive"
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-[#F5F3F0]" dir={isRtl ? "rtl" : "ltr"}>
            <div className="flex justify-end p-4 md:p-6">
                <LanguageToggle current={lang} onChange={toggleLang} isRtl={isRtl} />
            </div>

            <div className="flex flex-1 flex-col items-center justify-center p-6 md:p-12">

                <div className="w-full max-w-[520px] animate-fade-up">
                    <div className="flex items-center justify-center gap-3 mb-8">
                        <img src={logoImage} alt="Logo" className="w-10 h-10" />
                        <div>
                            <h2 className="font-display text-lg font-bold text-[#1F2937]">ديوان الصنعة</h2>
                            <p className="text-[10px] text-[#6B7280]">Diwane Essanaa</p>
                        </div>
                    </div>

                    <h1 className="text-2xl md:text-3xl font-bold text-[#1F2937] mb-1">إنشاء حساب</h1>
                    <p className="text-[#6B7280] text-sm mb-8">انضم إلى مجتمع ديوان الصنعة</p>

                    {!role ? (
                        <div className="space-y-4">
                            <p className="text-sm font-medium mb-4">اختر نوع حسابك</p>
                            <div className="grid grid-cols-1 gap-3">
                                {(["customer", "artisan", "researcher"] as UserType[]).map((r) => (
                                    <Button
                                        key={r}
                                        variant="outline"
                                        className="h-20 justify-start px-6 gap-4 border-2 border-[#D1D5DB] hover:border-[#8B6F47] group transition-all"
                                        onClick={() => setRole(r)}
                                    >
                                        <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center group-hover:bg-[#8B6F47]/10 transition-colors">
                                            <ShieldCheck className="w-5 h-5 group-hover:text-[#8B6F47]" />
                                        </div>
                                        <div className="text-start">
                                            <p className="font-bold text-[#1F2937] capitalize">{t(r)}</p>
                                            <p className="text-[10px] text-[#6B7280]">البدء في ديوان الصنعة كـ {t(r)}</p>
                                        </div>
                                    </Button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <form onSubmit={handleRegister} className="space-y-4 animate-fade-in">
                            <button
                                type="button"
                                onClick={() => setRole(null)}
                                className="flex items-center gap-2 text-sm text-[#6B7280] mb-4"
                            >
                                {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                                تغيير نوع الحساب
                            </button>

                            <InputField label="الاسم الكامل" required id="reg-name" placeholder="محمد علي" />
                            <InputField label="البريد الإلكتروني" required type="email" id="reg-email" placeholder="you@example.com" />
                            <div className="grid grid-cols-2 gap-4">
                                <InputField label="كلمة المرور" required type="password" id="reg-pass" placeholder="••••••••" />
                                <InputField label="تأكيد كلمة المرور" required type="password" id="reg-confirm" placeholder="••••••••" />
                            </div>

                            <Button className="w-full h-12 bg-[#8B6F47] hover:bg-[#6D5A38] text-white font-bold rounded-lg mt-4">
                                إنشاء الحساب
                            </Button>
                        </form>
                    )}

                    <p className="text-center text-sm text-[#6B7280] mt-8">
                        لديك حساب بالفعل؟{" "}
                        <Link to="/login" className="text-[#2C3E7F] font-bold hover:underline">تسجيل الدخول</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;

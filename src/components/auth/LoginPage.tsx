import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/useLanguage";
import { useAuth } from "@/hooks/useAuth";
import logoImage from "@/assets/logo.png";
import LanguageToggle from "../common/LanguageToggle";
import UserTypeSelector, { UserType } from "./UserTypeSelector";
import LoginForm from "./LoginForm";
import ForgotPasswordModal from "./ForgotPasswordModal";
import StatusMessage from "./StatusMessage";

const LoginPageHost = () => {
    const { lang, toggleLang, t, isRtl } = useLanguage();
    const { login } = useAuth();
    const [userType, setUserType] = useState<UserType>("customer");
    const [isLoading, setIsLoading] = useState(false);
    const [showForgot, setShowForgot] = useState(false);
    const [status, setStatus] = useState<{ type: any; title: string; desc?: string } | null>(null);

    const navigate = useNavigate();
    const { toast } = useToast();

    const handleLogin = async (data: any) => {
        setIsLoading(true);
        setStatus(null);

        try {
            // Attempt login
            // data contains { email, phone, password, userType, loginMethod } from LoginForm
            const loginIdentifier = data.loginMethod === "email" ? data.email : data.phone;

            const loggedInUser = await login(loginIdentifier, data.password);

            toast({
                title: t("signin"),
                description: "تم الدخول بنجاح"
            });

            if (loggedInUser.role === 'admin') {
                navigate("/dashboard/admin");
            } else {
                navigate("/");
            }
        } catch (error: any) {
            console.error("Login failed:", error);

            let errorMessage = "حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.";
            let errorType: "error" | "warning" = "error";

            if (error.message === "Failed to fetch" || error.name === "TypeError" || error.message?.includes("NetworkError")) {
                errorMessage = "خطأ في الاتصال بالخادم. يرجى التأكد من إعدادات Supabase والاتصال بالإنترنت.";
            } else if (error.message?.includes("Invalid login credentials")) {
                errorMessage = "بيانات الدخول غير صحيحة. يرجى التأكد من البريد وكلمة المرور.";
            } else {
                errorMessage = error.message || errorMessage;
            }

            setStatus({
                type: errorType,
                title: "فشل تسجيل الدخول",
                desc: errorMessage,
            });

            toast({
                variant: "destructive",
                title: "خطأ",
                description: errorMessage
            });
        } finally {
            setIsLoading(false);
        }
    };

    const translations = {
        customer: t("customer"),
        artisan: t("artisan"),
        researcher: t("researcher"),
        email: t("email"),
        instEmail: t("instEmail"),
        phone: t("phone"),
        password: t("password"),
        rememberMe: t("rememberMe"),
        forgotPassword: t("forgotPassword"),
        signInBtn: t("signInBtn"),
        signingIn: t("signingIn"),
    };

    return (
        <div className="min-h-screen flex flex-col bg-[#F5F3F0]" dir={isRtl ? "rtl" : "ltr"}>
            {/* Lang Toggle */}
            <div className="flex justify-end p-4 md:p-6">
                <LanguageToggle current={lang} onChange={toggleLang} isRtl={isRtl} />
            </div>

            <div className="flex flex-1 flex-col items-center justify-center p-6 md:p-12">

                <div className="w-full max-w-[440px] animate-fade-up">
                    {/* Logo */}
                    <div className="flex items-center justify-center gap-3 mb-10">
                        <img src={logoImage} alt="Logo" className="w-12 h-12" />
                        <div>
                            <h2 className="font-display text-xl font-bold text-[#1F2937]">ديوان الصنعة</h2>
                            <p className="text-xs text-[#6B7280]">Diwane Essanaa</p>
                        </div>
                    </div>

                    <h1 className="text-2xl md:text-3xl font-bold text-[#1F2937] mb-1">{t("signin")}</h1>
                    <p className="text-[#6B7280] text-sm mb-8">{t("subtitle")}</p>

                    <UserTypeSelector
                        current={userType}
                        onChange={setUserType}
                        translations={translations}
                    />

                    <div className="mt-8 space-y-6">
                        {userType === "customer" && (
                            <div className="grid grid-cols-2 gap-3">
                                <Button variant="outline" className="h-12 border-[#D1D5DB] bg-white hover:bg-gray-50 font-medium">Google</Button>
                                <Button variant="outline" className="h-12 border-[#D1D5DB] bg-white hover:bg-gray-50 font-medium">Facebook</Button>
                            </div>
                        )}

                        <LoginForm
                            userType={userType}
                            translations={translations}
                            onSubmit={handleLogin}
                            isLoading={isLoading}
                            onForgotClick={() => setShowForgot(true)}
                        />

                        {status && (
                            <StatusMessage
                                type={status.type}
                                title={status.title}
                                description={status.desc}
                            />
                        )}

                        <p className="text-center text-sm text-[#6B7280] pt-2">
                            {t("noAccount")}{" "}
                            <Link to="/register" className="text-[#2C3E7F] font-bold hover:underline">
                                {t("signUp")}
                            </Link>
                        </p>
                    </div>

                    <div className="flex items-center justify-center gap-2 mt-8 text-[10px] text-[#6B7280] uppercase tracking-wider">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
                        {t("secure")}
                    </div>
                </div>
            </div>

            <ForgotPasswordModal
                open={showForgot}
                onOpenChange={setShowForgot}
                isRtl={isRtl}
                translations={translations}
            />
        </div>
    );
};

export default LoginPageHost;

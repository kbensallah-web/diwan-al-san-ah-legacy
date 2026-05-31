import { useState } from "react";
import { Mail, Lock, Phone, Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import InputField from "./InputField";
import { UserType } from "./UserTypeSelector";
import { cn } from "@/lib/utils";

interface LoginFormProps {
    userType: UserType;
    translations: Record<string, string>;
    onSubmit: (data: any) => void;
    isLoading: boolean;
    onForgotClick: () => void;
}

const LoginForm = ({ userType, translations, onSubmit, isLoading, onForgotClick }: LoginFormProps) => {
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loginMethod, setLoginMethod] = useState<"email" | "phone">("email");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({ email, phone, password, userType, loginMethod });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5 animate-fade-in" noValidate>
            {/* Role specific method toggle */}
            {userType === "artisan" && (
                <div className="flex gap-1 p-1 rounded-lg bg-white border border-[#D1D5DB] mb-2">
                    {["email", "phone"].map((m) => (
                        <button
                            key={m}
                            type="button"
                            onClick={() => setLoginMethod(m as any)}
                            className={cn(
                                "flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all duration-200",
                                loginMethod === m ? "bg-[#8B6F47] text-white shadow-sm" : "text-[#6B7280] hover:bg-gray-50"
                            )}
                        >
                            {m === "email" ? "البريد" : "الهاتف"}
                        </button>
                    ))}
                </div>
            )}

            {/* Main input */}
            {loginMethod === "email" ? (
                <InputField
                    id="login-email"
                    label={userType === "researcher" ? translations.instEmail : translations.email}
                    type="email"
                    required
                    icon={<Mail className="w-[18px] h-[18px]" />}
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            ) : (
                <InputField
                    id="login-phone"
                    label={translations.phone}
                    type="tel"
                    required
                    icon={<Phone className="w-[18px] h-[18px]" />}
                    placeholder="+213 6XX XXX XXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />
            )}

            {/* Password */}
            <div className="space-y-2">
                <InputField
                    id="login-password"
                    label={translations.password}
                    type={showPassword ? "text" : "password"}
                    required
                    icon={<Lock className="w-[18px] h-[18px]" />}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    rightElement={
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="text-[#6B7280] hover:text-[#1F2937]"
                        >
                            {showPassword ? <EyeOff className="w-[18px] h-[18px]" /> : <Eye className="w-[18px] h-[18px]" />}
                        </button>
                    }
                />
                <div className="flex justify-end">
                    <button type="button" onClick={onForgotClick} className="text-xs text-[#2C3E7F] font-medium hover:underline">
                        {translations.forgotPassword}
                    </button>
                </div>
            </div>

            {/* Remember me */}
            <div className="flex items-center gap-2">
                <Checkbox id="remember" className="data-[state=checked]:bg-[#8B6F47] data-[state=checked]:border-[#8B6F47]" />
                <Label htmlFor="remember" className="text-sm text-[#6B7280] cursor-pointer">
                    {translations.rememberMe}
                </Label>
            </div>

            {/* Submit */}
            <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 text-base font-bold bg-[#8B6F47] hover:bg-[#6D5A38] text-white rounded-lg gap-2"
            >
                {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                {isLoading ? translations.signingIn : translations.signInBtn}
            </Button>
        </form>
    );
};

export default LoginForm;

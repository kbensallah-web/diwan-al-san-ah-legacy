import { useState } from "react";
import { Mail, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import InputField from "./InputField";

interface ForgotPasswordModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    isRtl: boolean;
    translations: Record<string, string>;
}

const ForgotPasswordModal = ({ open, onOpenChange, isRtl, translations }: ForgotPasswordModalProps) => {
    const [email, setEmail] = useState("");
    const [isSending, setIsSending] = useState(false);
    const [isSent, setIsSent] = useState(false);

    const handleSend = () => {
        setIsSending(true);
        setTimeout(() => {
            setIsSending(false);
            setIsSent(true);
        }, 1200);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-[400px] rounded-xl p-6" dir={isRtl ? "rtl" : "ltr"}>
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold text-[#1F2937]">إعادة تعيين كلمة المرور</DialogTitle>
                </DialogHeader>

                {!isSent ? (
                    <div className="space-y-4 mt-2">
                        <p className="text-sm text-[#6B7280]">أدخل بريدك الإلكتروني وسنرسل لك رابطاً لإعادة التعيين.</p>
                        <InputField
                            id="reset-email"
                            label={translations.email}
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            icon={<Mail className="w-[18px] h-[18px]" />}
                            placeholder="you@example.com"
                        />
                        <div className="flex gap-3 pt-2">
                            <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1">إلغاء</Button>
                            <Button
                                onClick={handleSend}
                                disabled={isSending || !email.includes("@")}
                                className="flex-1 bg-[#8B6F47] hover:bg-[#6D5A38] text-white"
                            >
                                {isSending && <Loader2 className="w-4 h-4 animate-spin me-2" />}
                                إرسال الرابط
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div className="p-4 rounded-lg bg-[#D1FAE5] border border-[#6EE7B7] mt-2 animate-fade-in text-center">
                        <p className="font-medium text-sm text-[#065F46]">✓ تم الإرسال بنجاح!</p>
                        <p className="text-xs text-[#065F46]/80 mt-1">تحقق من بريدك الوارد (والبريد العشوائي).</p>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
};

export default ForgotPasswordModal;

import { AlertTriangle, CheckCircle2, XCircle, Info, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatusMessageProps {
    type: "success" | "error" | "warning" | "info" | "pending";
    title: string;
    description?: string;
    className?: string;
}

const StatusMessage = ({ type, title, description, className }: StatusMessageProps) => {
    const configs = {
        success: { icon: CheckCircle2, bg: "bg-[#D1FAE5]", border: "border-[#6EE7B7]", text: "text-[#065F46]" },
        error: { icon: XCircle, bg: "bg-[#FEE2E2]", border: "border-[#FCA5A5]", text: "text-[#991B1B]" },
        warning: { icon: AlertTriangle, bg: "bg-[#FEF3C7]", border: "border-[#FBBF24]", text: "text-[#92400E]" },
        info: { icon: Info, bg: "bg-[#DBEAFE]", border: "border-[#93C5FD]", text: "text-[#1E40AF]" },
        pending: { icon: Lock, bg: "bg-[#F5F3F0]", border: "border-[#D1D5DB]", text: "text-[#6B7280]" },
    };

    const { icon: Icon, bg, border, text } = configs[type];

    return (
        <div className={cn("p-4 rounded-lg border flex items-start gap-3 animate-fade-in", bg, border, className)}>
            <Icon className={cn("w-5 h-5 flex-shrink-0 mt-0.5", text)} />
            <div>
                <p className={cn("font-bold text-sm", text)}>{title}</p>
                {description && <p className={cn("text-xs mt-1 opacity-80", text)}>{description}</p>}
            </div>
        </div>
    );
};

export default StatusMessage;

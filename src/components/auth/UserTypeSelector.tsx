import { cn } from "@/lib/utils";
import { ShoppingBag, User, BookOpen } from "lucide-react";

export type UserType = "customer" | "artisan" | "researcher";

interface UserTypeSelectorProps {
    current: UserType;
    onChange: (type: UserType) => void;
    translations: Record<string, string>;
}

const UserTypeSelector = ({ current, onChange, translations }: UserTypeSelectorProps) => {
    const users: { id: UserType; icon: any; label: string }[] = [
        { id: "customer", icon: ShoppingBag, label: translations.customer },
        { id: "artisan", icon: User, label: translations.artisan },
        { id: "researcher", icon: BookOpen, label: translations.researcher },
    ];

    return (
        <div className="flex gap-2 p-1 rounded-xl bg-white/60 border border-[#D1D5DB]">
            {users.map((u) => (
                <button
                    key={u.id}
                    type="button"
                    onClick={() => onChange(u.id)}
                    className={cn(
                        "flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-lg text-sm font-medium transition-all duration-200",
                        current === u.id
                            ? "bg-[#8B6F47] text-white shadow-md scale-[1.02]"
                            : "text-[#6B7280] hover:bg-white hover:text-[#1F2937]"
                    )}
                >
                    <u.icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{u.label}</span>
                </button>
            ))}
        </div>
    );
};

export default UserTypeSelector;

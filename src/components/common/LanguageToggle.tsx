import { Globe, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { Lang } from "@/hooks/useLanguage";

interface LanguageToggleProps {
    current: Lang;
    onChange: (lang: Lang) => void;
    isRtl: boolean;
}

const LanguageToggle = ({ current, onChange, isRtl }: LanguageToggleProps) => {
    const options: Record<Lang, string> = {
        ar: "العربية",
        fr: "Français",
        en: "English",
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    size="sm"
                    className="gap-2 text-[#6B7280] hover:text-[#1F2937] hover:bg-white/60 backdrop-blur"
                >
                    <Globe className="w-4 h-4" />
                    <span className="text-sm font-medium">{options[current]}</span>
                    <ChevronDown className="w-3 h-3 opacity-50" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align={isRtl ? "start" : "end"}>
                {(Object.keys(options) as Lang[]).map((l) => (
                    <DropdownMenuItem
                        key={l}
                        onClick={() => onChange(l)}
                        className={cn("cursor-pointer", current === l && "font-bold")}
                    >
                        {options[l]}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default LanguageToggle;

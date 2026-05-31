import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
    helperText?: string;
    icon?: React.ReactNode;
    rightElement?: React.ReactNode;
    required?: boolean;
}

const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(
    ({ label, error, helperText, icon, rightElement, required, className, id, type, ...props }, ref) => {
        return (
            <div className="space-y-2">
                <Label htmlFor={id} className="text-sm font-medium text-[#1F2937]">
                    {label} {required && <span className="text-[#EF4444] ms-1">*</span>}
                </Label>
                <div className="relative">
                    {icon && (
                        <div className="absolute start-3.5 top-1/2 -translate-y-1/2 text-[#6B7280] pointer-events-none">
                            {icon}
                        </div>
                    )}
                    <Input
                        ref={ref}
                        id={id}
                        type={type}
                        className={cn(
                            "h-12 ps-11 rounded-lg border transition-colors text-sm",
                            icon ? "ps-11" : "ps-4",
                            rightElement ? "pe-12" : "pe-4",
                            error
                                ? "border-[#EF4444] focus-visible:ring-[#EF4444]"
                                : "border-[#D1D5DB] focus-visible:ring-[#2C3E7F]",
                            className
                        )}
                        {...props}
                    />
                    {rightElement && (
                        <div className="absolute end-3.5 top-1/2 -translate-y-1/2">
                            {rightElement}
                        </div>
                    )}
                </div>
                {error ? (
                    <p role="alert" className="text-xs text-[#EF4444] mt-1 font-medium">
                        {error}
                    </p>
                ) : (
                    helperText && (
                        <p className="text-xs text-[#6B7280] mt-1">{helperText}</p>
                    )
                )}
            </div>
        );
    }
);

InputField.displayName = "InputField";

export default InputField;

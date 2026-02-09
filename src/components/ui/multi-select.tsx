"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { X, ChevronDown } from "lucide-react";
import { Badge } from "./badge";

interface MultiSelectProps {
  options: { value: string; label: string }[];
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  className?: string;
  error?: string;
}

export function MultiSelect({
  options,
  value,
  onChange,
  placeholder = "Select options...",
  className,
  error,
}: MultiSelectProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOption = (optionValue: string) => {
    if (value.includes(optionValue)) {
      onChange(value.filter((v) => v !== optionValue));
    } else {
      onChange([...value, optionValue]);
    }
  };

  const removeOption = (optionValue: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(value.filter((v) => v !== optionValue));
  };

  const selectedLabels = value.map(
    (v) => options.find((o) => o.value === v)?.label || v
  );

  return (
    <div className="relative">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex min-h-[40px] w-full cursor-pointer flex-wrap gap-1 rounded border bg-surface px-3 py-2 text-body transition-colors",
          "border-navy-200",
          isOpen && "border-brand-500 ring-2 ring-brand-500/20",
          error && "border-destructive",
          className
        )}
      >
        {value.length === 0 ? (
          <span className="text-ink-faint">{placeholder}</span>
        ) : (
          selectedLabels.map((label, index) => (
            <Badge
              key={value[index]}
              variant="primary"
              size="sm"
              className="gap-1"
            >
              {label}
              <button
                type="button"
                onClick={(e) => removeOption(value[index], e)}
                className="hover:bg-brand-600 rounded-full"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))
        )}
        <ChevronDown
          className={cn(
            "absolute right-3 top-3 h-4 w-4 text-ink-muted transition-transform",
            isOpen && "rotate-180"
          )}
        />
      </div>

      {isOpen && (
        <div className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded border border-navy-200 bg-surface shadow-md animate-fade-in">
          {options.map((option) => (
            <div
              key={option.value}
              onClick={() => toggleOption(option.value)}
              className={cn(
                "cursor-pointer px-3 py-2 text-body transition-colors hover:bg-navy-50",
                value.includes(option.value) && "bg-brand-50 text-brand-700"
              )}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

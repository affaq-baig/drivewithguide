"use client";

import { useCallback, useState } from "react";
import { cn } from "@/lib/utils";
import { Upload, X, FileText, Check } from "lucide-react";

interface FileUploadProps {
  accept?: string;
  maxSize?: number; // in MB
  value: File | null;
  onChange: (file: File | null) => void;
  label?: string;
  description?: string;
  error?: string;
  className?: string;
}

export function FileUpload({
  accept = "image/*,.pdf",
  maxSize = 5,
  value,
  onChange,
  label,
  description,
  error,
  className,
}: FileUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFile = useCallback(
    (file: File) => {
      setUploadError(null);

      // Check file size
      if (file.size > maxSize * 1024 * 1024) {
        setUploadError(`File size must be less than ${maxSize}MB`);
        return;
      }

      onChange(file);
    },
    [maxSize, onChange]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragActive(false);

      if (e.dataTransfer.files?.[0]) {
        handleFile(e.dataTransfer.files[0]);
      }
    },
    [handleFile]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files?.[0]) {
        handleFile(e.target.files[0]);
      }
    },
    [handleFile]
  );

  const removeFile = () => {
    onChange(null);
    setUploadError(null);
  };

  const displayError = error || uploadError;

  return (
    <div className={className}>
      {label && (
        <label className="text-small font-medium text-ink mb-2 block">
          {label}
        </label>
      )}

      {value ? (
        <div className="flex items-center gap-3 rounded border border-navy-200 bg-navy-50 p-3">
          <div className="flex h-10 w-10 items-center justify-center rounded bg-brand-100">
            <FileText className="h-5 w-5 text-brand-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-body font-medium text-ink truncate">
              {value.name}
            </p>
            <p className="text-small text-ink-muted">
              {(value.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-500">
              <Check className="h-4 w-4 text-white" />
            </div>
            <button
              type="button"
              onClick={removeFile}
              className="rounded p-1 text-ink-muted hover:bg-navy-200 hover:text-ink transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          className={cn(
            "relative flex flex-col items-center justify-center rounded border-2 border-dashed p-6 transition-colors",
            dragActive
              ? "border-brand-500 bg-brand-50"
              : "border-navy-200 hover:border-navy-300",
            displayError && "border-destructive"
          )}
        >
          <input
            type="file"
            accept={accept}
            onChange={handleChange}
            className="absolute inset-0 cursor-pointer opacity-0"
          />
          <Upload
            className={cn(
              "h-8 w-8 mb-2",
              dragActive ? "text-brand-500" : "text-ink-muted"
            )}
          />
          <p className="text-body text-ink">
            <span className="font-medium text-brand-600">Click to upload</span>{" "}
            or drag and drop
          </p>
          {description && (
            <p className="mt-1 text-small text-ink-muted">{description}</p>
          )}
        </div>
      )}

      {displayError && (
        <p className="mt-2 text-small text-destructive">{displayError}</p>
      )}
    </div>
  );
}

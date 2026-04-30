import React, { useRef, useState } from "react";
import Papa from "papaparse";
import { Upload, FileText, X, CheckCircle2 } from "lucide-react";
import { CSVRow } from "../types";
import { cn } from "../lib/utils";

interface CSVImporterProps {
  onDataLoaded: (data: CSVRow[], headers: string[], filename: string) => void;
}

export default function CSVImporter({ onDataLoaded }: CSVImporterProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.name.endsWith(".csv")) {
      setError("Please upload a CSV file.");
      return;
    }

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors.length > 0) {
          setError("Error parsing CSV: " + results.errors[0].message);
          return;
        }
        
        const data = results.data as CSVRow[];
        const headers = results.meta.fields || [];
        
        if (data.length === 0) {
          setError("The CSV file is empty.");
          return;
        }

        onDataLoaded(data, headers, file.name);
        setError(null);
      },
    });
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div className="w-full max-w-2xl">
      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={() => fileInputRef.current?.click()}
        className={cn(
          "relative group cursor-pointer border-2 border-dashed rounded-3xl p-16 transition-all duration-500 flex flex-col items-center justify-center gap-6",
          isDragging
            ? "border-indigo-500 bg-indigo-50/50"
            : "border-slate-200 hover:border-indigo-400 bg-white hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1"
        )}
      >
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept=".csv"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />
        
        <div className="w-20 h-20 rounded-2xl bg-slate-50 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 border border-slate-100 shadow-sm">
          <Upload className="w-10 h-10 text-indigo-600" />
        </div>

        <div className="text-center space-y-2">
          <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
            Drop your CSV source
          </h3>
          <p className="text-sm font-medium text-slate-400">
            Click to browse or drag & drop files
          </p>
        </div>

        {error && (
          <div className="absolute -bottom-12 left-0 right-0 flex items-center justify-center gap-2 text-red-500 text-sm font-bold uppercase tracking-wide animate-in fade-in slide-in-from-top-1">
            <X className="w-4 h-4" />
            {error}
          </div>
        )}
      </div>

      <div className="mt-12 grid grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div>
            <div className="text-slate-900 font-bold text-sm mb-1 leading-tight">
              Predictive Tagging
            </div>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              Headers automatically become usable tags for mapping.
            </p>
          </div>
        </div>
        <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div>
            <div className="text-slate-900 font-bold text-sm mb-1 leading-tight">
              Large Data Support
            </div>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              Optimized for thousands of rows and complex column schemas.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

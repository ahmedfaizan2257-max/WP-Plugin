import React, { useState } from "react";
import { GeneratedPage } from "../types";
import { FileText, Download, ChevronRight, Layout, Info, Wrench } from "lucide-react";
import { exportToWXR } from "../lib/exporter";
import { cn } from "../lib/utils";

interface PageGridProps {
  pages: GeneratedPage[];
  projectName: string;
  onBack: () => void;
}

export default function PageGrid({ pages, projectName, onBack }: PageGridProps) {
  const [selectedPageIndex, setSelectedPageIndex] = useState(0);
  const selectedPage = pages[selectedPageIndex];

  return (
    <div className="h-full flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500 overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm shrink-0">
        <div className="space-y-1">
           <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
             Batch Processing Result
           </div>
           <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
             {pages.length} Assets Synthesized
           </h2>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="px-6 py-3 rounded-xl border-2 border-slate-100 text-sm font-bold text-slate-500 hover:bg-slate-50 hover:border-slate-200 transition-all uppercase tracking-wide"
          >
            Modify Config
          </button>
          <button 
            onClick={() => exportToWXR(pages, projectName)}
            className="flex items-center gap-3 bg-indigo-600 text-white px-10 py-3 rounded-xl text-sm font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-600/20 active:scale-95 transition-all uppercase tracking-widest"
          >
            <Download className="w-5 h-5" />
            Export for WordPress
          </button>
        </div>
      </div>

      <div className="flex-1 grid lg:grid-cols-4 gap-8 min-h-0">
        {/* Page List */}
        <div className="lg:col-span-1 flex flex-col gap-4 overflow-hidden">
           <div className="flex items-center justify-between px-2">
             <div className="flex items-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-widest">
               <Layout className="w-4 h-4" />
               Generated Stack
             </div>
             <span className="text-[10px] font-mono text-slate-300">LIMIT: 1000</span>
           </div>
           <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-3">
             {pages.map((page, idx) => (
               <button
                 key={idx}
                 onClick={() => setSelectedPageIndex(idx)}
                 className={cn(
                   "w-full text-left p-4 rounded-2xl border-2 transition-all duration-300 group flex items-start gap-4",
                   selectedPageIndex === idx
                     ? "bg-slate-900 border-slate-900 text-white shadow-xl shadow-slate-900/10 -translate-y-0.5"
                     : "bg-white border-slate-100 hover:border-indigo-300 text-slate-900"
                 )}
               >
                 <div className={cn(
                   "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-mono text-[10px] font-bold border",
                   selectedPageIndex === idx ? "bg-white/10 border-white/10" : "bg-slate-50 border-slate-100"
                 )}>
                   {idx + 1}
                 </div>
                 <div className="flex-1 min-w-0">
                   <div className="font-bold text-sm truncate tracking-tight mb-1">
                     {page.title}
                   </div>
                   <div className={cn(
                     "text-[9px] font-mono truncate uppercase tracking-widest",
                     selectedPageIndex === idx ? "text-slate-400" : "text-slate-300"
                   )}>
                     PERMA: /{page.slug}
                   </div>
                 </div>
                 <ChevronRight className={cn(
                   "w-4 h-4 mt-2 transition-transform duration-300 group-hover:translate-x-1",
                   selectedPageIndex === idx ? "text-white" : "text-slate-200"
                 )} />
               </button>
             ))}
           </div>
        </div>

        {/* Preview Details */}
        <div className="lg:col-span-3 flex flex-col gap-6 overflow-hidden">
           <div className="flex-1 bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
             <div className="px-10 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
               <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center">
                    <Info className="w-4 h-4 text-indigo-500" />
                 </div>
                 <span className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em]">Instance Preview</span>
               </div>
               <div className="text-[10px] font-mono border border-slate-200 px-3 py-1.5 rounded-lg bg-white text-slate-400 font-bold">
                 WXR_INDEX: {1000 + selectedPageIndex}
               </div>
             </div>
             <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
                <div className="max-w-3xl mx-auto space-y-12">
                  <h1 className="text-5xl font-black font-sans tracking-tight leading-[1.1] text-slate-900">
                    {selectedPage.title}
                  </h1>
                  
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(selectedPage.data).map(([key, val]) => (
                      <div key={key} className="px-3 py-1.5 rounded-lg bg-slate-50 text-[10px] font-bold text-slate-400 border border-slate-100 flex items-center gap-2">
                        <span className="text-indigo-400 uppercase tracking-widest font-black text-[8px]">{key}</span>
                        <span className="text-slate-600">{val}</span>
                      </div>
                    ))}
                  </div>

                  <div className="w-full h-px bg-slate-100" />
                  
                  <div className="text-slate-600 leading-relaxed font-sans whitespace-pre-wrap max-w-none prose prose-indigo">
                    {selectedPage.content}
                  </div>
                </div>
             </div>
           </div>

           <div className="bg-indigo-50/50 border border-indigo-100/50 p-6 rounded-2xl flex items-center gap-6 shrink-0">
             <div className="bg-indigo-100 p-3 rounded-xl shadow-inner group transition-transform hover:scale-110">
                <Wrench className="w-6 h-6 text-indigo-600" />
             </div>
             <div className="flex-1">
               <h4 className="text-sm font-black text-indigo-900 uppercase tracking-widest mb-1.5">WordPress Integration Pipeline</h4>
               <p className="text-xs text-indigo-700/70 font-medium leading-relaxed">
                 Assets are exported in WXR (WordPress eXtended RSS) format. Import via <b className="text-indigo-800">Tools → Import → WordPress</b> in your local or remote WP environment.
               </p>
             </div>
             <div className="shrink-0">
               <div className="h-10 w-px bg-indigo-200 mx-4" />
             </div>
             <div className="flex flex-col items-center gap-1 shrink-0">
                <span className="text-[10px] font-black text-indigo-400 tracking-tighter uppercase">Compat Ratio</span>
                <span className="text-lg font-black text-indigo-600 leading-none">100%</span>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}

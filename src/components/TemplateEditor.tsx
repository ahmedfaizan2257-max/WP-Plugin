import React, { useState } from "react";
import { CSVRow } from "../types";
import { Tag, FileText, Globe, Type, Save } from "lucide-react";
import { cn } from "../lib/utils";

interface TemplateEditorProps {
  headers: string[];
  titleTemplate: string;
  slugTemplate: string;
  contentTemplate: string;
  onUpdate: (updates: {
    titleTemplate?: string;
    slugTemplate?: string;
    contentTemplate?: string;
  }) => void;
  onBack: () => void;
  onContinue: () => void;
  previewData?: CSVRow;
}

export default function TemplateEditor({
  headers,
  titleTemplate,
  slugTemplate,
  contentTemplate,
  onUpdate,
  onContinue,
  previewData,
}: TemplateEditorProps) {
  const [activeField, setActiveField] = useState<'title' | 'slug' | 'content'>('content');
  
  const insertTag = (tag: string) => {
    const tagStr = `{{${tag}}}`;
    if (activeField === 'title') onUpdate({ titleTemplate: titleTemplate + tagStr });
    if (activeField === 'slug') onUpdate({ slugTemplate: slugTemplate + tagStr });
    if (activeField === 'content') onUpdate({ contentTemplate: contentTemplate + tagStr });
  };

  const PagePreview = () => {
    if (!previewData) return null;

    const renderPreview = (text: string) => {
      let result = text || "";
      headers.forEach(h => {
        const regex = new RegExp(`{{${h}}}`, "g");
        const val = previewData[h] || h;
        result = result.replace(regex, `<span class="bg-indigo-50 text-indigo-700 px-1 rounded font-bold border border-indigo-100">${val}</span>`);
      });
      return result;
    };

    return (
      <div className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden h-full flex flex-col shadow-inner">
        <div className="bg-white px-4 py-3 border-b border-slate-200 flex items-center gap-3">
           <div className="flex gap-1.5">
             <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
             <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
             <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
           </div>
           <div className="flex-1 bg-slate-50 rounded border border-slate-100 px-3 py-1.5 text-[11px] text-slate-400 truncate font-mono">
             yoursite.com/{slugTemplate ? slugTemplate.replace(/\{\{([^}]+)\}\}/g, '$1') : "path"}
           </div>
        </div>
        <div className="p-10 overflow-y-auto flex-1 bg-white mx-4 mt-4 mb-4 rounded-xl border border-slate-100 shadow-sm">
          <div className="prose prose-slate max-w-none">
            <h1 className="text-3xl font-extrabold font-sans tracking-tight text-slate-900 mb-6 leading-tight" 
                dangerouslySetInnerHTML={{ __html: renderPreview(titleTemplate || "Untitled Post") }} 
            />
            <div className="w-full h-px bg-slate-100 mb-8" />
            <div className="text-slate-600 whitespace-pre-wrap font-sans text-sm leading-relaxed"
                 dangerouslySetInnerHTML={{ __html: renderPreview(contentTemplate || "Design your template structure...") }}
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex bg-white h-full overflow-hidden">
      {/* Sidebar - Detected Columns */}
      <div className="w-72 border-r border-slate-100 bg-slate-50/30 flex flex-col">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400">
            <Tag className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Detected Columns</span>
          </div>
          <span className="bg-indigo-100 text-indigo-700 text-[9px] font-bold px-2 py-0.5 rounded-full">
            {headers.length} TOTAL
          </span>
        </div>
        <div className="flex-1 p-4 overflow-y-auto space-y-2 custom-scrollbar">
          {headers.map((header) => (
            <button
              key={header}
              onClick={() => insertTag(header)}
              className="w-full text-left p-3 rounded-xl border border-slate-200 bg-white hover:border-indigo-400 hover:shadow-md hover:shadow-indigo-500/5 transition-all group flex items-center justify-between"
            >
              <span className="text-xs font-mono font-bold text-slate-600 truncate mr-2">
                {header}
              </span>
              <span className="text-[10px] text-slate-300 group-hover:text-indigo-400">➔</span>
            </button>
          ))}
        </div>
        <div className="p-6 border-t border-slate-100 bg-white space-y-4">
           <p className="text-[10px] text-slate-400 font-medium italic text-center">
             Select a column to insert it into the <b>focused</b> field below.
           </p>
           <button 
             onClick={onContinue}
             className="w-full py-3 bg-slate-900 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
           >
             <Save className="w-4 h-4" />
             Generate Assets
           </button>
        </div>
      </div>

      {/* Main Editor */}
      <div className="flex-1 overflow-y-auto bg-white p-8 custom-scrollbar">
        <div className="max-w-3xl mx-auto space-y-10">
          <div className="space-y-8">
            <div className="space-y-3">
               <label className={cn(
                 "text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 transition-colors",
                 activeField === 'title' ? "text-indigo-600" : "text-slate-400"
               )}>
                 <Type className="w-3.5 h-3.5" />
                 Template Title
                 {activeField === 'title' && <span className="text-indigo-400 normal-case font-medium ml-auto">Editing Mode</span>}
               </label>
               <input 
                 value={titleTemplate}
                 onFocus={() => setActiveField('title')}
                 onChange={(e) => onUpdate({ titleTemplate: e.target.value })}
                 placeholder="e.g. {{Service}} in {{City}} - Best Rates"
                 className={cn(
                   "w-full px-5 py-4 rounded-2xl border-2 transition-all font-sans text-xl font-bold placeholder:text-slate-200 bg-slate-50/50 focus:outline-none focus:ring-0",
                   activeField === 'title' ? "border-indigo-500 bg-white shadow-lg shadow-indigo-500/5" : "border-slate-100"
                 )}
               />
            </div>

            <div className="space-y-3">
               <label className={cn(
                 "text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 transition-colors",
                 activeField === 'slug' ? "text-indigo-600" : "text-slate-400"
               )}>
                 <Globe className="w-3.5 h-3.5" />
                 Permastruct Slug
                 {activeField === 'slug' && <span className="text-indigo-400 normal-case font-medium ml-auto">Editing Mode</span>}
               </label>
               <div className={cn(
                 "flex items-center gap-2 px-5 py-3 rounded-2xl border-2 transition-all",
                 activeField === 'slug' ? "border-indigo-500 bg-white shadow-lg shadow-indigo-500/5" : "border-slate-100 bg-slate-50/50"
               )}>
                 <span className="text-xs text-slate-300 font-mono">yoursite.com/</span>
                 <input 
                   value={slugTemplate}
                   onFocus={() => setActiveField('slug')}
                   onChange={(e) => onUpdate({ slugTemplate: e.target.value })}
                   placeholder="service-in-{{city}}"
                   className="flex-1 bg-transparent focus:outline-none font-mono text-xs text-slate-600 placeholder:text-slate-300"
                 />
               </div>
            </div>

            <div className="space-y-3">
               <label className={cn(
                 "text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 transition-colors",
                 activeField === 'content' ? "text-indigo-600" : "text-slate-400"
               )}>
                 <FileText className="w-3.5 h-3.5" />
                 Markup Content
                 {activeField === 'content' && <span className="text-indigo-400 normal-case font-medium ml-auto">Editing Mode</span>}
               </label>
               <textarea 
                 value={contentTemplate}
                 onFocus={() => setActiveField('content')}
                 onChange={(e) => onUpdate({ contentTemplate: e.target.value })}
                 rows={15}
                 placeholder="Compose your dynamic block here... supports HTML & tags."
                 className={cn(
                   "w-full px-6 py-6 rounded-3xl border-2 transition-all font-sans bg-slate-50/30 resize-none leading-loose text-slate-700 focus:outline-none focus:ring-0",
                   activeField === 'content' ? "border-indigo-500 bg-white shadow-lg shadow-indigo-500/5" : "border-slate-100"
                 )}
               />
            </div>
          </div>
        </div>
      </div>

      {/* Preview Section */}
      <div className="w-[500px] border-l border-slate-100 p-8 hidden xl:flex flex-col gap-4">
        <div className="flex items-center justify-between">
           <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
             Live Context Preview
           </label>
           <button className="text-[10px] font-bold text-indigo-600 hover:underline">REFRESH SNAPSHOT</button>
        </div>
        <div className="flex-1 min-h-0">
          <PagePreview />
        </div>
      </div>
    </div>
  );
}

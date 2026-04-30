import React, { useState } from "react";
import CSVImporter from "./components/CSVImporter";
import TemplateEditor from "./components/TemplateEditor";
import PageGrid from "./components/PageGrid";
import { Project, CSVRow, GeneratedPage } from "./types";
import { generatePages } from "./lib/exporter";
import { Package, Github, Layers, Zap, Info } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "./lib/utils";

type Step = 'import' | 'edit' | 'results';

export default function App() {
  const [step, setStep] = useState<Step>('import');
  const [projectName, setProjectName] = useState("My Programmatic Project");
  const [csvData, setCsvData] = useState<CSVRow[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [titleTemplate, setTitleTemplate] = useState("");
  const [slugTemplate, setSlugTemplate] = useState("");
  const [contentTemplate, setContentTemplate] = useState("");
  const [generatedPages, setGeneratedPages] = useState<GeneratedPage[]>([]);

  const handleDataLoaded = (data: CSVRow[], headers: string[], filename: string) => {
    setCsvData(data);
    setHeaders(headers);
    setProjectName(filename.replace('.csv', ''));
    setStep('edit');
    
    // Auto-setup basic templates if first time
    if (headers.length > 0) {
      setTitleTemplate(`Best ${headers[0]} in World`);
      setSlugTemplate(`${headers[0]}`);
      setContentTemplate(`<h1>About {{${headers[0]}}}</h1>\n<p>Looking for the best {{${headers[0]}}}? This guide covers everything you need to know.</p>`);
    }
  };

  const handleGenerate = () => {
    const project: Project = {
      id: Date.now().toString(),
      name: projectName,
      csvData,
      headers,
      template: contentTemplate,
      titleTemplate,
      slugTemplate,
      createdAt: Date.now(),
    };
    const results = generatePages(project);
    setGeneratedPages(results);
    setStep('results');
  };

  return (
    <div className="h-screen w-full bg-slate-50 flex overflow-hidden font-sans text-slate-900">
      {/* Sidebar Navigation */}
      <aside className="w-72 bg-slate-900 flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">
              <Zap className="w-6 h-6 fill-current" />
            </div>
            <div>
              <span className="text-white font-bold tracking-tight text-lg block leading-none">PagePulse</span>
              <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest leading-none mt-1 inline-block">Engine v1.0.0</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-6 space-y-4">
          <div className={cn(
            "flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200",
            step === 'import' ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20" : "text-slate-400"
          )}>
            <div className={cn(
              "text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center border",
              step === 'import' ? "bg-white text-indigo-600 border-white" : "border-slate-700"
            )}>1</div>
            <span className="text-sm font-medium">Source Data</span>
          </div>

          <div className={cn(
            "flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200",
            step === 'edit' ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20" : "text-slate-400"
          )}>
            <div className={cn(
              "text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center border",
              step === 'edit' ? "bg-white text-indigo-600 border-white" : "border-slate-700"
            )}>2</div>
            <span className="text-sm font-medium">Template Mapper</span>
          </div>

          <div className={cn(
            "flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200",
            step === 'results' ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20" : "text-slate-400 opacity-50"
          )}>
            <div className={cn(
              "text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center border",
              step === 'results' ? "bg-white text-indigo-600 border-white" : "border-slate-700"
            )}>3</div>
            <span className="text-sm font-medium">Export Assets</span>
          </div>
        </nav>

        <div className="p-6 mt-auto border-t border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-[11px]">
             <span className="text-slate-500 uppercase tracking-wider font-bold">System Status</span>
             <div className="flex items-center gap-1.5">
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
               <span className="text-emerald-400 font-medium">Ready</span>
             </div>
          </div>
          <div className="flex items-center justify-between text-[11px]">
             <span className="text-slate-500 uppercase tracking-wider font-bold">Engine Load</span>
             <span className="text-slate-300 font-medium">0.2ms</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Project:</span>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-lg border border-slate-100">
               <Layers className="w-4 h-4 text-slate-400" />
               <span className="font-semibold text-slate-700">{projectName}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 mr-4 px-4 py-2 bg-indigo-50 rounded-lg text-indigo-600 text-xs font-bold">
               <Info className="w-4 h-4" />
               {csvData.length} ROWS DETECTED
            </div>
            <button className="px-5 py-2.5 text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors uppercase tracking-wide">Save Prototype</button>
            {step === 'edit' && (
              <button 
                onClick={handleGenerate}
                className="px-8 py-2.5 bg-slate-900 text-white text-sm font-bold rounded-xl shadow-lg shadow-slate-900/10 hover:bg-slate-800 active:scale-95 transition-all uppercase tracking-wider"
              >
                Assemble Output
              </button>
            )}
          </div>
        </header>

        {/* Working Viewport */}
        <section className="flex-1 overflow-hidden p-8">
          <AnimatePresence mode="wait">
            {step === 'import' && (
              <motion.div
                key="import"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="max-w-4xl mx-auto h-full flex flex-col justify-center gap-12"
              >
                <div className="space-y-4">
                  <h2 className="text-5xl font-black tracking-tight text-slate-900 leading-none">
                    Import Source <br />
                    <span className="text-indigo-600">Inventory.</span>
                  </h2>
                  <p className="text-lg text-slate-500 max-w-xl font-medium leading-relaxed">
                    PagePulse reads your structured data and transforms it into 
                    thousands of unique, programmatic landing pages for WordPress.
                  </p>
                </div>
                
                <CSVImporter onDataLoaded={handleDataLoaded} />
              </motion.div>
            )}

            {step === 'edit' && (
              <motion.div
                key="edit"
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                className="h-full flex flex-col gap-6"
              >
                <div className="flex flex-col gap-1">
                  <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Tagging & Mapping Interface</h2>
                  <p className="text-slate-500 text-sm font-medium">Define your dynamic templates using {"{{column_name}}"} syntax.</p>
                </div>

                <div className="flex-1 min-h-0 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                  <TemplateEditor 
                    headers={headers}
                    titleTemplate={titleTemplate}
                    slugTemplate={slugTemplate}
                    contentTemplate={contentTemplate}
                    onUpdate={(updates) => {
                      if (updates.titleTemplate !== undefined) setTitleTemplate(updates.titleTemplate);
                      if (updates.slugTemplate !== undefined) setSlugTemplate(updates.slugTemplate);
                      if (updates.contentTemplate !== undefined) setContentTemplate(updates.contentTemplate);
                    }}
                    onBack={() => setStep('import')}
                    onContinue={handleGenerate}
                    previewData={csvData[0]}
                  />
                </div>
              </motion.div>
            )}

            {step === 'results' && (
              <motion.div
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full"
              >
                <PageGrid 
                  pages={generatedPages} 
                  projectName={projectName}
                  onBack={() => setStep('edit')}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Bottom Progress Bar */}
        <footer className="bg-white border-t border-slate-200 h-14 flex items-center px-8 flex-none">
          <div className="flex-1 bg-slate-100 h-1.5 rounded-full overflow-hidden flex">
            <div 
              className="bg-indigo-600 transition-all duration-700 ease-out" 
              style={{ width: step === 'import' ? '25%' : step === 'edit' ? '75%' : '100%' }}
            />
          </div>
          <span className="ml-6 text-[10px] font-black text-slate-400 uppercase tracking-widest shrink-0">
            {step === 'import' ? '25%' : step === 'edit' ? '75%' : '100%'} COMPLETE
          </span>
        </footer>
      </main>
    </div>
  );
}

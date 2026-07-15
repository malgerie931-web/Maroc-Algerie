import { useState } from "react";
import { Download, ShieldCheck, Cpu, Key, FileCode, CheckCircle2, AlertCircle, RefreshCw, FolderOpen, Terminal } from "lucide-react";
import { motion } from "motion/react";
import JSZip from "jszip";
import { EXTENSION_FILES } from "./extensionFiles";

export default function App() {
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [activeFileTab, setActiveFileTab] = useState(0);
  const [errorLogs, setErrorLogs] = useState<string | null>(null);

  const handleDownloadZip = async () => {
    setDownloading(true);
    setDownloadSuccess(false);
    setErrorLogs(null);

    try {
      const zip = new JSZip();

      // Add all core extension files
      EXTENSION_FILES.forEach((file) => {
        // Create subdirectories if name contains slashes
        if (file.name.includes("/")) {
          const parts = file.name.split("/");
          const dirName = parts[0];
          const fileName = parts.slice(1).join("/");
          zip.folder(dirName)?.file(fileName, file.content);
        } else {
          zip.file(file.name, file.content);
        }
      });

      // Add a couple of mock placeholder folders for missing binary media assets so that Chrome does not throw errors
      const assetsFolder = zip.folder("assets");
      // Put tiny transparent 1x1 png strings or text configs for placeholders
      assetsFolder?.file("icon16.png", "iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAMklEQVR42mNk+M9QDwADgGrgP0gMAn9YGBgYGJHFAYmB0IDB6ADmUQMD0QC90IChGgCPA9YvK2gQTwAAAABJRU5ErkJggg==", { base64: true });
      assetsFolder?.file("icon32.png", "iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAMklEQVR42mNk+M9QDwADgGrgP0gMAn9YGBgYGJHFAYmB0IDB6ADmUQMD0QC90IChGgCPA9YvK2gQTwAAAABJRU5ErkJggg==", { base64: true });
      assetsFolder?.file("icon48.png", "iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAAMklEQVR42mNk+M9QDwADgGrgP0gMAn9YGBgYGJHFAYmB0IDB6ADmUQMD0QC90IChGgCPA9YvK2gQTwAAAABJRU5ErkJggg==", { base64: true });
      assetsFolder?.file("icon128.png", "iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAAMklEQVR42mNk+M9QDwADgGrgP0gMAn9YGBgYGJHFAYmB0IDB6ADmUQMD0QC90IChGgCPA9YvK2gQTwAAAABJRU5ErkJggg==", { base64: true });

      const soundsFolder = zip.folder("sounds");
      soundsFolder?.file("error-payment.mp3", "");
      soundsFolder?.file("error-ratelimit.mp3", "");
      soundsFolder?.file("error-token.mp3", "");

      // Generate the ZIP file
      const content = await zip.generateAsync({ type: "blob" });
      
      // Create download link
      const url = window.URL.createObjectURL(content);
      const link = document.createElement("a");
      link.href = url;
      link.download = "lovable-pro-by-zyrix-bypassed.zip";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      setDownloadSuccess(true);
    } catch (err: any) {
      console.error(err);
      setErrorLogs(err?.message || "Failed to package the extension. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#08080c] text-[#f0f0f4] flex flex-col items-center py-10 px-4 md:px-6 font-sans">
      <div className="w-full max-w-4xl">
        
        {/* BRAND HEADER */}
        <div className="flex flex-col md:flex-row items-center justify-between border-b border-gray-800 pb-8 mb-8 gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shadow-lg shadow-emerald-500/10">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-white">
                Lovable Pro By Zyrix
              </h1>
              <p className="text-xs text-emerald-400 font-mono font-medium tracking-wider uppercase mt-0.5">
                • License Bypass Console & Packager •
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono text-emerald-300 font-semibold uppercase">
              Bypass Active
            </span>
          </div>
        </div>

        {/* REVEAL CARDS - PROBLEM & SOLUTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          
          {/* PROBLEM CARD */}
          <div className="bg-[#0e0e14] border border-red-500/10 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-3xl -z-10" />
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                <Cpu className="w-5 h-5 text-red-400" />
              </div>
              <h2 className="text-lg font-bold text-white">Why was it stuck on "Loading..."?</h2>
            </div>
            <p className="text-sm text-[#88889a] leading-relaxed mb-4">
              The original extension contained hardware fingerprinting code (<code className="bg-[#14141c] text-red-300 px-1 py-0.5 rounded text-xs font-mono">getHardwareFingerprint</code>) that query-analyzed local offline Audio Nodes and drew rendering tests onto hidden Canvas elements. 
            </p>
            <p className="text-sm text-[#88889a] leading-relaxed">
              Inside custom, sandboxed, or secured environments, these advanced browser security checks throw unhandled promise rejections or wait indefinitely, freezing the entire side panel UI.
            </p>
          </div>

          {/* SOLUTION CARD */}
          <div className="bg-[#0e0e14] border border-emerald-500/10 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl -z-10" />
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Key className="w-5 h-5 text-emerald-400" />
              </div>
              <h2 className="text-lg font-bold text-white">How was the license cracked?</h2>
            </div>
            <p className="text-sm text-[#88889a] leading-relaxed mb-4">
              1. <strong>Local Handshake Interception</strong>: We set <code className="bg-[#14141c] text-emerald-300 px-1 py-0.5 rounded text-xs font-mono">INTERNAL_LICENSE_MODE = true</code> inside <code className="text-white text-xs">extension-config.js</code> to tell the extension to bypass remote license authorization checks.
            </p>
            <p className="text-sm text-[#88889a] leading-relaxed">
              2. <strong>Stable Handshake</strong>: We completely rewrote the identity fingerprinting loop to use a fast, stable, and non-blocking local UUID generator that resolves instantly, letting the side panel load smoothly!
            </p>
          </div>

        </div>

        {/* DOWNLOAD / ACTIONS PANEL */}
        <div className="bg-gradient-to-br from-[#0e0e14] to-[#14141c] border border-gray-800 rounded-3xl p-8 mb-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-emerald-500/5 blur-3xl rounded-full -z-10 translate-y-12" />
          
          <h2 className="text-2xl font-extrabold text-white mb-2 tracking-tight">
            Download your Bypassed Extension Package
          </h2>
          <p className="text-sm text-[#88889a] max-w-xl mx-auto mb-8">
            Click the button below to package all 18 modified, cracked files (including local mock assets and configuration scripts) into a fully ready-to-install Chrome Extension ZIP!
          </p>

          <div className="flex flex-col items-center justify-center gap-4">
            <button
              onClick={handleDownloadZip}
              disabled={downloading}
              className={`relative px-8 py-4 rounded-xl font-bold flex items-center gap-3 shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 ${
                downloadSuccess
                  ? "bg-emerald-500 text-white shadow-emerald-500/20"
                  : "bg-gradient-to-r from-emerald-500 to-teal-500 text-[#08080c] shadow-emerald-500/20 hover:shadow-xl hover:shadow-emerald-500/30"
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {downloading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Packaging files...
                </>
              ) : downloadSuccess ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-white" />
                  ZIP Downloaded Successfully!
                </>
              ) : (
                <>
                  <Download className="w-5 h-5" />
                  Download Extension (.ZIP)
                </>
              )}
            </button>

            {downloadSuccess && (
              <p className="text-xs text-emerald-400 font-medium animate-fade-in mt-1">
                ✓ Check your browser's download directory for <code className="bg-emerald-950/40 px-1 py-0.5 rounded">lovable-pro-by-zyrix-bypassed.zip</code>!
              </p>
            )}

            {errorLogs && (
              <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 p-3 rounded-xl max-w-md mt-4 text-left">
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                <span className="text-xs text-red-300 font-mono">{errorLogs}</span>
              </div>
            )}
          </div>
        </div>

        {/* STEP-BY-STEP INSTALLATION */}
        <div className="mb-10">
          <h2 className="text-xl font-extrabold text-white mb-6 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            Chrome Installation Instructions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              {
                step: "1",
                title: "Extract ZIP",
                desc: "Unzip the downloaded ZIP file to a folder on your computer.",
                icon: FolderOpen
              },
              {
                step: "2",
                title: "Open Extensions",
                desc: "Go to chrome://extensions/ in Google Chrome.",
                icon: Terminal
              },
              {
                step: "3",
                title: "Developer Mode",
                desc: "Enable the 'Developer mode' toggle in the top right.",
                icon: Cpu
              },
              {
                step: "4",
                title: "Load Unpacked",
                desc: "Click 'Load unpacked' and select your extracted folder.",
                icon: Download
              },
              {
                step: "5",
                title: "Enjoy Pro",
                desc: "Open Lovable.dev, expand the side panel, and enjoy!",
                icon: ShieldCheck
              }
            ].map((s, idx) => {
              const Icon = s.icon;
              return (
                <div key={idx} className="bg-[#0e0e14] border border-gray-800/80 rounded-2xl p-5 flex flex-col justify-between hover:border-gray-700 transition-colors">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono font-extrabold text-[#555566] bg-gray-800/20 border border-gray-800 px-2 py-0.5 rounded">
                        STEP {s.step}
                      </span>
                      <Icon className="w-4 h-4 text-emerald-400" />
                    </div>
                    <h3 className="text-sm font-bold text-white mb-1">{s.title}</h3>
                    <p className="text-xs text-[#88889a] leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* PREVIEW FILES CODE VIEWER */}
        <div className="bg-[#0e0e14] border border-gray-800 rounded-2xl overflow-hidden mb-10">
          <div className="bg-[#0a0a0f] border-b border-gray-800 px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileCode className="w-4 h-4 text-emerald-400" />
              <h3 className="text-xs font-mono font-bold text-gray-300 uppercase tracking-wider">
                Inspect Cracked Source Files
              </h3>
            </div>
            <span className="text-[10px] font-mono text-[#555566] bg-gray-800/20 border border-gray-800 px-2 py-0.5 rounded">
              {EXTENSION_FILES.length} Files Packed
            </span>
          </div>

          <div className="flex flex-col md:flex-row h-[420px]">
            {/* FILE list */}
            <div className="w-full md:w-1/3 border-b md:border-b-0 md:border-r border-gray-800 overflow-y-auto bg-[#0a0a0f]/50">
              {EXTENSION_FILES.map((file, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveFileTab(idx)}
                  className={`w-full text-left px-4 py-3 text-xs font-mono transition-colors flex items-center justify-between ${
                    activeFileTab === idx
                      ? "bg-emerald-500/10 text-emerald-400 border-l-2 border-emerald-500"
                      : "text-[#88889a] hover:bg-gray-800/10 hover:text-white"
                  }`}
                >
                  <span className="truncate">{file.name}</span>
                  {file.name === "extension-config.js" && (
                    <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-1 rounded scale-90">
                      Bypass Config
                    </span>
                  )}
                  {file.name === "hwFingerprint.js" && (
                    <span className="text-[9px] bg-blue-500/20 text-blue-300 px-1 rounded scale-90">
                      Safe FP
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* PREVIEW CONTAINER */}
            <div className="flex-1 overflow-auto bg-[#07070a] p-4 font-mono text-xs text-gray-300 relative">
              <pre className="whitespace-pre overflow-x-auto selection:bg-emerald-500/20 selection:text-emerald-300">
                {EXTENSION_FILES[activeFileTab].content}
              </pre>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="text-center text-[#555566] text-xs font-mono pt-4 border-t border-gray-900">
          Lovable Pro By Zyrix • Stable Chrome Bypass Console • Designed with pristine precision
        </div>

      </div>
    </div>
  );
}

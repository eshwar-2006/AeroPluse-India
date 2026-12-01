import React, { useState } from 'react';
import {
  X,
  GitBranch,
  GitCommit,
  CheckCircle,
  Copy,
  ExternalLink,
  Terminal,
  ShieldCheck,
  FolderGit2,
} from 'lucide-react';

interface GitHubModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GitHubModal: React.FC<GitHubModalProps> = ({ isOpen, onClose }) => {
  const [repoUrl, setRepoUrl] = useState('https://github.com/eshwar-2006/AeroPluse-India.git');
  const [tokenInput, setTokenInput] = useState('');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (!isOpen) return null;

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const authenticatedUrl = tokenInput.trim()
    ? `https://${tokenInput.trim()}@github.com/eshwar-2006/AeroPluse-India.git`
    : repoUrl;

  const pushCommand = tokenInput.trim()
    ? `git remote set-url origin ${authenticatedUrl}\ngit push -u origin main`
    : `git remote set-url origin ${repoUrl}\ngit push -u origin main`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-7 border border-slate-200 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-md">
            <FolderGit2 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Connect AeroPulse India to GitHub
            </h2>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-slate-500">Target Profile:</span>
              <a
                href="https://github.com/eshwar-2006"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-blue-600 hover:underline inline-flex items-center gap-1"
              >
                <span>github.com/eshwar-2006</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Current Local Git Status Box */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 mb-5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-700">Local Git Repository:</span>
            <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full text-[11px] border border-emerald-200">
              <CheckCircle className="w-3 h-3" />
              Remote Configured & Ready
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 pt-1 font-mono">
            <div className="flex items-center gap-1.5">
              <GitBranch className="w-3.5 h-3.5 text-blue-600" />
              <span>Branch: <strong>main</strong></span>
            </div>
            <div className="flex items-center gap-1.5">
              <GitCommit className="w-3.5 h-3.5 text-purple-600" />
              <span>Owner: <strong>@eshwar-2006</strong></span>
            </div>
          </div>

          <div className="text-[11px] text-slate-500 font-mono truncate pt-1 border-t border-slate-200/60">
            origin: <span className="text-slate-800 font-bold">https://github.com/eshwar-2006/AeroPluse-India.git</span>
          </div>
        </div>

        {/* Options to Push */}
        <div className="space-y-5 text-xs text-slate-700">
          {/* Method 1: Push via GitHub Personal Access Token (PAT) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 text-sm">
                Option 1: Push via GitHub Token
              </span>
              <a
                href="https://github.com/settings/tokens/new?scopes=repo&description=AeroPulse-India-AIStudio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline flex items-center gap-1 font-semibold text-xs"
              >
                <span>Generate GitHub Token (repo)</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <p className="text-[11px] text-slate-500 leading-relaxed">
              GitHub requires a <strong>Personal Access Token (classic or fine-grained)</strong> with <code className="bg-slate-100 px-1 py-0.5 rounded text-slate-700">repo</code> permissions to push over HTTPS:
            </p>

            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-slate-600">
                Paste GitHub Personal Access Token (ghp_...):
              </label>
              <input
                type="password"
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="bg-[#0B1528] rounded-xl p-3.5 text-sky-300 font-mono text-[11px] relative border border-slate-800">
              <button
                onClick={() => copyToClipboard(pushCommand, 1)}
                className="absolute top-2.5 right-2.5 flex items-center gap-1 px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[10px] cursor-pointer"
              >
                <Copy className="w-3 h-3" />
                <span>{copiedIndex === 1 ? 'Copied!' : 'Copy'}</span>
              </button>
              <pre className="overflow-x-auto whitespace-pre leading-relaxed">
                {pushCommand}
              </pre>
            </div>
          </div>

          {/* Method 2: AI Studio Native GitHub Export */}
          <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 space-y-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span className="font-bold text-blue-900 text-xs">
                Option 2: 1-Click AI Studio Direct Sync
              </span>
            </div>
            <p className="text-[11px] text-blue-800 leading-relaxed">
              You can also use AI Studio’s built-in GitHub connection in the top header bar of your browser window (next to <strong>&ldquo;Remix&rdquo;</strong>, <strong>&ldquo;Share&rdquo;</strong>, and <strong>&ldquo;Publish&rdquo;</strong>). Click <strong>Share / Export</strong> &rarr; select <strong>&ldquo;Export to GitHub&rdquo;</strong> &rarr; select your account <strong>@eshwar-2006</strong>.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
          <a
            href="https://github.com/eshwar-2006/AeroPluse-India"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1"
          >
            <span>Open eshwar-2006/AeroPluse-India</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <span className="text-[11px] text-slate-400">
            KHATROTH ESHWAR • Production Ready
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

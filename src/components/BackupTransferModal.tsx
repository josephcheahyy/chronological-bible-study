import React, { useRef, useState } from 'react';
import {
  ArrowLeftRight,
  Check,
  Copy,
  Download,
  Upload,
  X,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { useDialogA11y } from '../hooks/useDialogA11y';

function encodeSyncCode(json: string): string {
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return `CHRONOS1:${window.btoa(binary)}`;
}

export const BackupTransferModal: React.FC = () => {
  const {
    state,
    isBackupModalOpen,
    closeBackupModal,
    exportStudyStateJson,
    importStudyStateJson,
  } = useStudy();

  const modalRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [importDraft, setImportDraft] = useState('');
  const [copiedSync, setCopiedSync] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  useDialogA11y(isBackupModalOpen, modalRef, closeBackupModal);

  if (!isBackupModalOpen) return null;

  const studiedCount = state.completedEventIds.length;
  const wordCount = Object.keys(state.wordBank).length;
  const noteCount = Object.keys(state.notes).length;
  const bookmarkCount = state.bookmarkedEventIds.length;

  const handleDownloadJson = () => {
    const json = exportStudyStateJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const stamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `chronos-scripture-backup-${stamp}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedback({ kind: 'ok', text: 'Downloaded JSON backup file.' });
  };

  const handleCopySyncCode = async () => {
    try {
      const code = encodeSyncCode(exportStudyStateJson());
      await navigator.clipboard.writeText(code);
      setCopiedSync(true);
      setFeedback({
        kind: 'ok',
        text: 'Copied sync code! Paste it into Backup & Transfer on your phone or PC.',
      });
      window.setTimeout(() => setCopiedSync(false), 2200);
    } catch {
      setFeedback({
        kind: 'err',
        text: 'Clipboard access was blocked—use Download Backup (.json) instead.',
      });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const result = importStudyStateJson(text);
      if (result.ok) {
        setFeedback({ kind: 'ok', text: result.summary ?? 'Backup restored.' });
        setImportDraft('');
      } else {
        setFeedback({ kind: 'err', text: result.error ?? 'Failed to restore backup.' });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handlePasteRestore = () => {
    const result = importStudyStateJson(importDraft);
    if (result.ok) {
      setFeedback({ kind: 'ok', text: result.summary ?? 'Backup restored.' });
      setImportDraft('');
    } else {
      setFeedback({ kind: 'err', text: result.error ?? 'Failed to restore backup.' });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/65 p-4 backdrop-blur-[2px]"
      onClick={closeBackupModal}
      role="dialog"
      aria-modal="true"
      aria-label="Backup and Transfer Progress"
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-stone-200 bg-parchment-50 p-5 sm:p-6 shadow-2xl space-y-5 dark:border-stone-800 dark:bg-stone-925"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-900 dark:bg-amber-950 dark:text-amber-300">
              <ArrowLeftRight className="h-3 w-3" /> Phone ↔ PC Sync
            </span>
            <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-stone-900 dark:text-parchment-50">
              Backup & Transfer Progress
            </h2>
          </div>
          <button
            type="button"
            onClick={closeBackupModal}
            aria-label="Close backup modal"
            className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-200/70 dark:hover:bg-stone-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Current Local Data Summary */}
        <div className="grid grid-cols-4 gap-2 text-center">
          {[
            { label: 'Studied', value: studiedCount },
            { label: 'Word Bank', value: wordCount },
            { label: 'Notes', value: noteCount },
            { label: 'Bookmarks', value: bookmarkCount },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-stone-200 bg-white/85 px-2 py-2.5 dark:border-stone-800 dark:bg-stone-900/70"
            >
              <div className="font-serif text-2xl font-bold text-stone-900 dark:text-parchment-50">
                {item.value}
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* Export Section */}
        <div className="rounded-xl border border-stone-200 bg-white/85 p-4 space-y-3 dark:border-stone-800 dark:bg-stone-900/70">
          <div className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
            1. Export From This Device
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-stone-900 px-4 py-2 text-xs font-bold text-parchment-50 hover:bg-stone-800 dark:bg-amber-600 dark:text-stone-950 dark:hover:bg-amber-500"
            >
              <Download className="h-4 w-4" /> Download Backup (.json)
            </button>
            <button
              type="button"
              onClick={handleCopySyncCode}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-stone-300 bg-parchment-50 px-4 py-2 text-xs font-bold text-stone-800 hover:border-amber-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
            >
              {copiedSync ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> Sync Code
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" /> Copy Sync Code
                </>
              )}
            </button>
          </div>
        </div>

        {/* Import / Restore Section */}
        <div className="rounded-xl border border-stone-200 bg-white/85 p-4 space-y-3 dark:border-stone-800 dark:bg-stone-900/70">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              2. Restore on Another Device
            </span>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileChange}
              className="sr-only"
              aria-label="Upload backup JSON file"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-stone-300 bg-parchment-50 px-3 py-1 text-xs font-bold text-stone-800 hover:border-amber-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
            >
              <Upload className="h-3.5 w-3.5" /> Import .json File
            </button>
          </div>

          <textarea
            rows={3}
            value={importDraft}
            onChange={(e) => setImportDraft(e.target.value)}
            placeholder="Or paste a CHRONOS1:... sync code or exported JSON here..."
            aria-label="Paste backup JSON or sync code"
            className="w-full rounded-xl border border-stone-200 bg-parchment-50 p-3 font-mono text-xs text-stone-900 placeholder:text-stone-400 focus:border-amber-600 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
          />

          <button
            type="button"
            disabled={!importDraft.trim()}
            onClick={handlePasteRestore}
            className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-800 disabled:opacity-45"
          >
            <CheckCircle2 className="h-4 w-4" /> Restore Progress
          </button>
        </div>

        {/* Validation / Status Feedback */}
        {feedback && (
          <div
            role="status"
            className={`flex items-start gap-2 rounded-xl px-3.5 py-2.5 text-xs font-medium ${
              feedback.kind === 'ok'
                ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                : 'bg-red-50 text-red-900 dark:bg-red-950/40 dark:text-red-200'
            }`}
          >
            {feedback.kind === 'ok' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        <div className="flex items-start gap-2 rounded-xl bg-parchment-100/80 px-3 py-2 text-[11px] text-stone-600 dark:bg-stone-900 dark:text-stone-400">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
          <span>
            100% local & private—no account or cloud server needed. Your study progress never
            leaves your browser unless you export it yourself.
          </span>
        </div>
      </div>
    </div>
  );
};

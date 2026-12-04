import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ArrowRight, BookOpenCheck, Layers, Sparkles } from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { useDialogA11y } from '../hooks/useDialogA11y';

export const OrderExplainerModal: React.FC = () => {
  const { isOrderModalOpen, closeOrderModal } = useStudy();
  const navigate = useNavigate();
  const modalRef = useRef<HTMLDivElement>(null);

  useDialogA11y(isOrderModalOpen, modalRef, closeOrderModal);

  if (!isOrderModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 backdrop-blur-[2px]"
      onClick={closeOrderModal}
      role="dialog"
      aria-modal="true"
      aria-label="Why isn't the Bible in chronological order?"
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-stone-200 bg-parchment-50 p-6 shadow-2xl dark:border-stone-800 dark:bg-stone-925"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-amber-900 dark:bg-amber-950 dark:text-amber-300">
              <Sparkles className="h-3 w-3" /> 0-to-Hero Key Insight
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-stone-900 dark:text-parchment-50">
              Why isn’t the Bible in chronological order?
            </h2>
          </div>
          <button
            type="button"
            onClick={closeOrderModal}
            className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-200/70 dark:hover:bg-stone-800"
            aria-label="Close explainer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
          The Bible isn’t a single novel—it’s a <strong>66-book library</strong> arranged by{' '}
          <strong>literary genre (and length)</strong>, much like a bookstore organizes History, Poetry,
          and Letters on separate shelves. Reading page 1 to page 1,200 straight through jumps forward
          and backward by centuries!
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-stone-200 bg-white/80 p-4 dark:border-stone-800 dark:bg-stone-900/60">
            <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
              Old Testament Shelves
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs text-stone-700 dark:text-stone-300">
              <li><strong>1. Law (5):</strong> Genesis–Deuteronomy (chronological spine!)</li>
              <li><strong>2. History (12):</strong> Joshua–Esther (reaches 430 BC—the very end!)</li>
              <li><strong>3. Poetry & Wisdom (5):</strong> Rewinds back to Abraham (Job) & David/Solomon!</li>
              <li><strong>4. Prophets (17):</strong> Rewinds AGAIN into 2 Kings, Exile, and Ezra!</li>
            </ul>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white/80 p-4 dark:border-stone-800 dark:bg-stone-900/60">
            <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
              New Testament Shelves
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs text-stone-700 dark:text-stone-300">
              <li><strong>1. Gospels (4):</strong> 4 parallel biographies of the same 35 years.</li>
              <li><strong>2. Acts (1):</strong> The early church timeline spine (AD 30–62).</li>
              <li><strong>3. Paul’s Letters (13):</strong> Ordered <em>longest → shortest</em> (Romans first, Philemon last), NOT by date!</li>
              <li><strong>4. General Letters + Revelation (9):</strong> James was written <em>first</em> (~AD 45)!</li>
            </ul>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/50 dark:bg-amber-950/25">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
            <Layers className="h-3.5 w-3.5" /> 3 Classic "Wait, What?!" Moments Solved
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed text-amber-950 dark:text-amber-100">
            <li>
              • <strong>Book of Job (#18 canonical → #2 chronological):</strong> Job lived alongside
              Abraham—not after Nehemiah!
            </li>
            <li>
              • <strong>Haggai & Zechariah (#37–38 → inside Ezra 5–6):</strong> They were literally
              the preachers cheering on the Temple builders in Ezra.
            </li>
            <li>
              • <strong>Romans (#45 → #51) vs. Galatians (#48 → #46):</strong> Paul wrote Galatians
              ~8 years earlier; Romans only comes first because it’s his longest letter.
            </li>
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-2.5">
          <button
            type="button"
            onClick={() => {
              closeOrderModal();
              navigate('/books');
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 dark:hover:bg-stone-700"
          >
            <BookOpenCheck className="h-4 w-4" /> Compare All 66 Books
          </button>
          <button
            type="button"
            onClick={() => {
              closeOrderModal();
              navigate('/timeline');
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-parchment-50 hover:bg-stone-800 dark:bg-amber-600 dark:text-stone-950 dark:hover:bg-amber-500"
          >
            Explore Chronological Timeline <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

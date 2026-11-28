import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, UploadCloud, Film, ImageIcon, CheckCircle2, Loader2, MapPin } from 'lucide-react';
import { submitProject } from '../api/api.js';

const MAX_FILES = 12;
// Matches Cloudinary's free-plan per-file limits (larger files are rejected there).
const MAX_IMAGE_MB = 10;
const MAX_VIDEO_MB = 100;
const MB = 1024 * 1024;

function FilePreview({ file, onRemove }) {
  // One object URL per file, released when the preview goes away.
  const [url, setUrl] = useState(null);
  useEffect(() => {
    const u = URL.createObjectURL(file);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [file]);
  const isVideo = file.type.startsWith('video/');
  if (!url) return <div className="h-24 w-24 shrink-0 bg-steel-100 dark:bg-steel-800" />;
  return (
    <div className="relative group h-24 w-24 border border-steel-200 dark:border-steel-700 overflow-hidden shrink-0 bg-steel-100 dark:bg-steel-800">
      {isVideo ? (
        <video src={url} className="h-full w-full object-cover" muted />
      ) : (
        <img src={url} alt={file.name} className="h-full w-full object-cover" />
      )}
      <div className="absolute top-1 left-1 h-5 w-5 grid place-items-center bg-steel-950/70 text-steel-100">
        {isVideo ? <Film size={11} /> : <ImageIcon size={11} />}
      </div>
      {/* Always-visible remove button — phones have no hover to reveal it */}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${file.name}`}
        className="absolute top-0 right-0 h-8 w-8 grid place-items-center bg-steel-950/70 text-white hover:bg-red-600 active:scale-90 transition"
      >
        <X size={14} />
      </button>
    </div>
  );
}

const initialForm = { title: '', description: '', location: '', submittedBy: '', contact: '' };

export default function UploadModal({ open, onClose, onUploaded }) {
  const [files, setFiles] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [dragOver, setDragOver] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const inputRef = useRef(null);

  const reset = () => {
    setFiles([]);
    setForm(initialForm);
    setStatus('idle');
    setProgress(0);
    setError('');
    setNotice('');
  };

  const handleClose = () => {
    onClose();
    setTimeout(reset, 250);
  };

  const addFiles = useCallback((fileList) => {
    const incoming = [];
    const skipped = [];
    Array.from(fileList).forEach((f) => {
      const isVideo = f.type.startsWith('video/');
      if (!isVideo && !f.type.startsWith('image/')) return skipped.push(`${f.name} (not a photo/video)`);
      const maxMb = isVideo ? MAX_VIDEO_MB : MAX_IMAGE_MB;
      if (f.size > maxMb * MB) return skipped.push(`${f.name} (over ${maxMb} MB)`);
      incoming.push(f);
    });
    setNotice(skipped.length ? `Skipped: ${skipped.join(', ')}` : '');
    setFiles((prev) => [...prev, ...incoming].slice(0, MAX_FILES));
  }, []);

  const onDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    addFiles(e.dataTransfer.files);
  };

  const removeFile = (idx) => setFiles((prev) => prev.filter((_, i) => i !== idx));

  const isValid = files.length > 0 && form.location.trim().length > 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid || status === 'submitting') return;
    setStatus('submitting');
    setError('');

    try {
      const project = await submitProject(form, files, setProgress);
      setStatus('success');
      setTimeout(() => {
        onUploaded(project);
        reset();
      }, 1400);
    } catch (err) {
      setStatus('error');
      setError(
        err?.userMessage ||
          err?.response?.data?.error ||
          'Could not reach the server — check your MONGODB_URI / Cloudinary setup in .env.'
      );
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-steel-950/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6"
          onMouseDown={(e) => e.target === e.currentTarget && handleClose()}
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="corner-brackets w-full sm:max-w-xl max-h-[92dvh] overflow-y-auto overscroll-contain bg-steel-25 dark:bg-steel-900 border border-steel-200 dark:border-steel-700"
          >
            <div className="flex items-center justify-between px-6 h-16 border-b border-steel-200 dark:border-steel-700 sticky top-0 bg-steel-25 dark:bg-steel-900">
              <div>
                <h2 className="font-medium text-steel-900 dark:text-steel-50">Log a completed job</h2>
                <p className="tick-label mt-0.5">PHOTOS/VIDEO + LOCATION REQUIRED</p>
              </div>
              <button
                onClick={handleClose}
                aria-label="Close"
                className="h-9 w-9 grid place-items-center border border-steel-200 dark:border-steel-700 hover:border-spark-500 hover:text-spark-500"
              >
                <X size={18} />
              </button>
            </div>

            {status === 'success' ? (
              <div className="px-6 py-16 flex flex-col items-center text-center gap-3">
                <div className="relative">
                  <CheckCircle2 size={44} className="text-spark-500" strokeWidth={1.5} />
                  <span className="absolute -top-2 -right-2 h-2 w-2 rounded-full bg-spark-400 animate-spark" />
                </div>
                <p className="font-medium text-steel-900 dark:text-steel-50">Added to the site log</p>
                <p className="text-sm text-steel-500 dark:text-steel-400">Thanks — it now appears on the projects board.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="px-5 sm:px-6 pt-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:pb-6 flex flex-col gap-5">
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOver(true);
                  }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={onDrop}
                  onClick={() => inputRef.current?.click()}
                  className={`cursor-pointer select-none active:scale-[0.99] border-2 border-dashed px-5 py-8 flex flex-col items-center justify-center text-center gap-2 transition-colors ${
                    dragOver
                      ? 'border-spark-500 bg-spark-500/5'
                      : 'border-steel-300 dark:border-steel-600 hover:border-steel-400 dark:hover:border-steel-500'
                  }`}
                >
                  <UploadCloud size={26} strokeWidth={1.5} className={dragOver ? 'text-spark-500' : 'text-steel-400'} />
                  <p className="text-sm text-steel-600 dark:text-steel-300">
                    <span className="text-spark-500 font-medium">
                      <span className="[@media(hover:none)]:hidden">Choose files</span>
                      <span className="hidden [@media(hover:none)]:inline">Tap to take or choose photos / videos</span>
                    </span>
                    <span className="[@media(hover:none)]:hidden"> or drag photos / videos here</span>
                  </p>
                  <p className="tick-label">
                    PHOTOS ≤ {MAX_IMAGE_MB} MB · VIDEOS ≤ {MAX_VIDEO_MB} MB · UP TO {MAX_FILES} FILES
                  </p>
                  <input
                    ref={inputRef}
                    type="file"
                    accept="image/*,video/*"
                    multiple
                    className="hidden"
                    onChange={(e) => addFiles(e.target.files)}
                  />
                </div>

                {notice && <p className="text-[13px] text-steel-500 dark:text-steel-400">{notice}</p>}

                {files.length > 0 && (
                  <div className="flex flex-wrap gap-2.5">
                    {files.map((f, i) => (
                      <FilePreview key={`${f.name}-${i}`} file={f} onRemove={() => removeFile(i)} />
                    ))}
                  </div>
                )}

                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-medium text-steel-700 dark:text-steel-200 flex items-center gap-1.5">
                    <MapPin size={13} className="text-spark-500" /> Location <span className="text-spark-500">*</span>
                  </span>
                  <input
                    required
                    value={form.location}
                    autoComplete="address-level2"
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="e.g. Porvorim, Goa"
                    className="border border-steel-200 dark:border-steel-700 bg-transparent px-3.5 h-11 text-base sm:text-sm outline-none focus:border-spark-500"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-medium text-steel-700 dark:text-steel-200">Job title</span>
                  <input
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g. MS Gate & Grill Work"
                    maxLength={120}
                    className="border border-steel-200 dark:border-steel-700 bg-transparent px-3.5 h-11 text-base sm:text-sm outline-none focus:border-spark-500"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-medium text-steel-700 dark:text-steel-200">Notes (optional)</span>
                  <textarea
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="What was done on site?"
                    maxLength={1000}
                    rows={3}
                    className="border border-steel-200 dark:border-steel-700 bg-transparent px-3.5 py-2.5 text-base sm:text-sm outline-none focus:border-spark-500 resize-none"
                  />
                </label>

                <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-medium text-steel-700 dark:text-steel-200">Your name</span>
                    <input
                      value={form.submittedBy}
                      autoComplete="name"
                      onChange={(e) => setForm({ ...form, submittedBy: e.target.value })}
                      placeholder="Optional"
                      maxLength={80}
                      className="border border-steel-200 dark:border-steel-700 bg-transparent px-3.5 h-11 text-base sm:text-sm outline-none focus:border-spark-500"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-medium text-steel-700 dark:text-steel-200">Your contact</span>
                    <input
                      value={form.contact}
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      onChange={(e) => setForm({ ...form, contact: e.target.value })}
                      placeholder="Optional"
                      maxLength={80}
                      className="border border-steel-200 dark:border-steel-700 bg-transparent px-3.5 h-11 text-base sm:text-sm outline-none focus:border-spark-500"
                    />
                  </label>
                </div>

                {status === 'submitting' && (
                  <div className="h-1 w-full bg-steel-200 dark:bg-steel-700 overflow-hidden">
                    <div
                      className="h-full bg-spark-500 transition-all duration-200"
                      style={{ width: `${Math.max(progress, 6)}%` }}
                    />
                  </div>
                )}

                {status === 'error' && (
                  <p className="text-[13px] text-red-500 border border-red-500/30 bg-red-500/5 px-3.5 py-2.5">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={!isValid || status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 bg-steel-900 dark:bg-steel-50 text-steel-25 dark:text-steel-900 h-12 text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed enabled:active:scale-[0.98] transition hover:bg-spark-600 dark:hover:bg-spark-400 dark:hover:text-steel-900 transition-colors"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Uploading… {progress}%
                    </>
                  ) : (
                    'Add to the site log'
                  )}
                </button>
                {!isValid && (
                  <p className="tick-label -mt-2 text-center">
                    Add at least one photo/video and a location to continue
                  </p>
                )}
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

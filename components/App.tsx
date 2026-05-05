'use client';

import { useState, useEffect, useRef } from 'react';
import Header from './Header';
import DropZone from './DropZone';
import FileList from './FileList';
import CombiningView from './CombiningView';
import DoneView from './DoneView';
import BackgroundDecor from './BackgroundDecor';
import { getPageCount, mergePdfs } from '@/lib/pdf-merge';
import type { PdfFile, Stage, HeadMood } from '@/types';

export default function App() {
  const [stage, setStage] = useState<Stage>('idle');
  const [files, setFiles] = useState<PdfFile[]>([]);
  const [outputName, setOutputName] = useState('combined');
  const [editingName, setEditingName] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mergedBytes, setMergedBytes] = useState<Uint8Array | null>(null);
  const [headMood, setHeadMood] = useState<HeadMood>('happy');
  const [dark, setDark] = useState(false);
  const [pawCursor, setPawCursor] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [dragId, setDragId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);
  const addMoreInputRef = useRef<HTMLInputElement>(null);
  const fileListRef = useRef<HTMLDivElement>(null);
  const prevFilesLengthRef = useRef(0);

  // Sync dark mode to <html data-theme>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, [dark]);

  // Sync paw cursor to <html data-paw-cursor>
  useEffect(() => {
    document.documentElement.setAttribute('data-paw-cursor', pawCursor ? 'true' : 'false');
  }, [pawCursor]);

  useEffect(() => {
    if (prevFilesLengthRef.current === 0 && files.length > 0) {
      fileListRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    prevFilesLengthRef.current = files.length;
  }, [files.length]);

  function flashMood(mood: HeadMood, duration = 1200) {
    setHeadMood(mood);
    setTimeout(() => setHeadMood('happy'), duration);
  }

  async function addFiles(incoming: FileList | File[]) {
    const arr = Array.from(incoming).filter(
      (f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')
    );
    if (arr.length === 0) return;

    flashMood('tongue');

    const newEntries: PdfFile[] = arr.map((f) => ({
      id: crypto.randomUUID(),
      name: f.name,
      size: f.size,
      pages: 0,
      file: f,
    }));

    setFiles((prev) => [...prev, ...newEntries]);

    // Read page counts asynchronously
    for (const entry of newEntries) {
      const pages = await getPageCount(entry.file);
      setFiles((prev) =>
        prev.map((f) => (f.id === entry.id ? { ...f, pages } : f))
      );
    }
  }

  // Drop zone handlers
  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
    setHovering(true);
  }

  function handleDragLeave() {
    setHovering(false);
  }

  async function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setHovering(false);
    if (e.dataTransfer.files.length > 0) {
      await addFiles(e.dataTransfer.files);
    }
  }

  // File row drag-to-reorder
  function handleRowDragStart(e: React.DragEvent, id: string) {
    setDragId(id);
    e.dataTransfer.effectAllowed = 'move';
  }

  function handleRowDragOver(e: React.DragEvent, id: string) {
    e.preventDefault();
    setOverId(id);
  }

  function handleRowDrop(e: React.DragEvent, id: string) {
    e.preventDefault();
    if (dragId == null) return;
    setFiles((prev) => {
      const from = prev.findIndex((f) => f.id === dragId);
      const to = prev.findIndex((f) => f.id === id);
      if (from < 0 || to < 0 || from === to) return prev;
      const next = [...prev];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
    setDragId(null);
    setOverId(null);
  }

  function handleRowDragEnd() {
    setDragId(null);
    setOverId(null);
  }

  function removeFile(id: string) {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  }

  async function startCombine() {
    if (files.length < 2) return;
    setStage('combining');
    setProgress(0);
    setMergedBytes(null);

    try {
      const bytes = await mergePdfs(files, (pct) => setProgress(pct));
      setMergedBytes(bytes);
      setTimeout(() => setStage('done'), 450);
    } catch (err) {
      console.error('Merge failed:', err);
      setStage('idle');
    }
  }

  function reset() {
    setStage('idle');
    setFiles([]);
    setProgress(0);
    setMergedBytes(null);
    setOutputName('combined');
    setEditingName(false);
    setHeadMood('happy');
  }

  const ink = dark ? '#F4E7D2' : '#3A2E22';

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg)',
        color: 'var(--ink)',
        fontFamily: 'var(--font-jakarta), system-ui, sans-serif',
        padding: '32px 56px 80px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <BackgroundDecor ink={ink} />

      <Header
        mood={headMood}
        dark={dark}
        onToggleDark={() => setDark((d) => !d)}
        pawCursor={pawCursor}
        onTogglePaw={() => setPawCursor((p) => !p)}
      />

      {stage === 'idle' && (
        <>
          <DropZone
            hovering={hovering}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onFiles={addFiles}
          />
          {files.length > 0 && (
            <div ref={fileListRef}>
            <FileList
              files={files}
              dragId={dragId}
              overId={overId}
              onRowDragStart={handleRowDragStart}
              onRowDragOver={handleRowDragOver}
              onRowDrop={handleRowDrop}
              onRowDragEnd={handleRowDragEnd}
              onRemove={removeFile}
              outputName={outputName}
              setOutputName={setOutputName}
              editingName={editingName}
              setEditingName={setEditingName}
              onCombine={startCombine}
              onAddMore={() => addMoreInputRef.current?.click()}
              onClear={() => setFiles([])}
            />
            </div>
          )}
        </>
      )}

      {stage === 'combining' && (
        <CombiningView
          progress={progress}
          fileCount={files.length}
          outputName={outputName}
        />
      )}

      {stage === 'done' && mergedBytes && (
        <DoneView
          files={files}
          outputName={outputName}
          mergedBytes={mergedBytes}
          onReset={reset}
        />
      )}

      {/* Hidden input for "Add more" triggered from FileList */}
      <input
        ref={addMoreInputRef}
        type="file"
        multiple
        accept=".pdf,application/pdf"
        style={{ display: 'none' }}
        onChange={(e) => {
          if (e.target.files) addFiles(e.target.files);
          e.target.value = '';
        }}
      />
    </div>
  );
}

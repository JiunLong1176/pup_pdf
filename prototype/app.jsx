/* PDF Combiner — cute line-art puppy edition */

const { useState, useRef, useEffect, useCallback, useMemo } = React;

// ---------- Demo file pool (so the upload button gives the user something to play with) ----------
const DEMO_TITLES = [
  'Tax Return 2025.pdf', 'Vet Records – Biscuit.pdf', 'Resume_v4_final_FINAL.pdf',
  'Lease Agreement.pdf', 'Hiking Trail Map.pdf', 'Recipe Book Draft.pdf',
  'Q3 Financial Report.pdf', 'Wedding Invite.pdf', 'Bark Park Bylaws.pdf',
  'Frequent Sniffer Card.pdf', 'Insurance Policy.pdf', 'Doggy Daycare Contract.pdf',
  'Travel Itinerary – Aspen.pdf', 'Boarding Pass.pdf', 'Birthday Menu.pdf',
  'Apartment Floorplan.pdf', 'Concert Tickets.pdf', 'Lab Results.pdf',
  'Puppy Training Notes.pdf', 'Notebook Sketches.pdf', 'Meal Plan.pdf',
  'Annual Report.pdf', 'Reading List.pdf', 'Move-in Checklist.pdf',
];

const randomSize = () => {
  // weighted toward a few hundred kb -> few mb
  const r = Math.random();
  if (r < 0.15) return Math.floor(80 + Math.random() * 200) + ' KB';
  if (r < 0.85) return (0.4 + Math.random() * 6).toFixed(1) + ' MB';
  return (7 + Math.random() * 18).toFixed(1) + ' MB';
};
const randomPages = () => 1 + Math.floor(Math.random() ** 2 * 60);

let _id = 1;
const makeFile = (name) => ({
  id: _id++,
  name: name || DEMO_TITLES[Math.floor(Math.random() * DEMO_TITLES.length)],
  size: randomSize(),
  pages: randomPages(),
});

// ---------- App ----------
function App({ dark = false, pawCursor = false }) {

  const [files, setFiles] = useState([]);
  const [hovering, setHovering] = useState(false);
  const [dragId, setDragId] = useState(null);
  const [overId, setOverId] = useState(null);
  const [outputName, setOutputName] = useState('My Pawesome Combined.pdf');
  const [editingName, setEditingName] = useState(false);
  const [stage, setStage] = useState('idle'); // idle | combining | done
  const [progress, setProgress] = useState(0);
  const [headMood, setHeadMood] = useState('happy');

  // demo: simulate progress
  useEffect(() => {
    if (stage !== 'combining') return;
    setProgress(0);
    let p = 0;
    const t = setInterval(() => {
      p += 1.6 + Math.random() * 2.4;
      if (p >= 100) {
        p = 100;
        setProgress(100);
        clearInterval(t);
        setTimeout(() => setStage('done'), 450);
      } else {
        setProgress(p);
      }
    }, 80);
    return () => clearInterval(t);
  }, [stage]);

  // Add files (drag-drop or button) — simulate by creating mock entries
  const addFiles = (count = 1, names = null) => {
    const items = [];
    for (let i = 0; i < count; i++) {
      const name = names && names[i];
      items.push(makeFile(name));
    }
    setFiles((f) => [...f, ...items]);
    setHeadMood('tongue');
    setTimeout(() => setHeadMood('happy'), 1200);
  };

  // ---- Drop zone handlers ----
  const onDrop = (e) => {
    e.preventDefault();
    setHovering(false);
    const dropped = Array.from(e.dataTransfer?.files || []);
    if (dropped.length > 0) {
      const names = dropped.map(f => f.name.endsWith('.pdf') ? f.name : f.name + '.pdf');
      addFiles(dropped.length, names);
    } else {
      // Real drag of nothing — give them a few demo files for the prototype demo
      addFiles(3 + Math.floor(Math.random() * 4));
    }
  };
  const onDragOver = (e) => { e.preventDefault(); setHovering(true); };
  const onDragLeave = () => setHovering(false);

  const removeFile = (id) => {
    setFiles((f) => f.filter(x => x.id !== id));
  };

  // ---- Reorder via row drag ----
  const reorder = (from, to) => {
    if (from === to) return;
    setFiles((arr) => {
      const a = [...arr];
      const [m] = a.splice(from, 1);
      a.splice(to, 0, m);
      return a;
    });
  };

  const onRowDragStart = (e, id) => {
    setDragId(id);
    e.dataTransfer.effectAllowed = 'move';
    try { e.dataTransfer.setData('text/plain', String(id)); } catch (_) {}
  };
  const onRowDragOver = (e, id) => {
    e.preventDefault();
    setOverId(id);
  };
  const onRowDrop = (e, id) => {
    e.preventDefault();
    if (dragId == null) return;
    const from = files.findIndex(f => f.id === dragId);
    const to = files.findIndex(f => f.id === id);
    if (from >= 0 && to >= 0) reorder(from, to);
    setDragId(null); setOverId(null);
  };
  const onRowDragEnd = () => { setDragId(null); setOverId(null); };

  // ---- Combine ----
  const startCombine = () => {
    if (files.length < 2) return;
    setStage('combining');
  };
  const reset = () => {
    setStage('idle');
    setFiles([]);
    setProgress(0);
  };

  const totalPages = files.reduce((s, f) => s + f.pages, 0);
  const totalSizeMB = files.reduce((s, f) => {
    const m = parseFloat(f.size);
    return s + (f.size.includes('KB') ? m / 1024 : m);
  }, 0);

  // ---- Theme ----
  const theme = dark ? {
    bg: '#1F1A14', card: '#2A2218', cardEdge: '#3A2E22',
    ink: '#F4E7D2', inkDim: '#B8A88E', caramel: '#E0B584', cream: '#3A2E22',
    accentBg: '#3A2E22', dropBg: '#231C14',
  } : {
    bg: '#FAF4EA', card: '#FFFCF6', cardEdge: '#E8DCC4',
    ink: '#3A2E22', inkDim: '#8B6F47', caramel: '#D4A574', cream: '#FAF4EA',
    accentBg: '#F4E7D2', dropBg: '#FFFCF6',
  };

  return (
    <div
      className={pawCursor ? 'paw-cursor' : ''}
      style={{
        minHeight: '100%', background: theme.bg, color: theme.ink,
        fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
        padding: '32px 56px 80px', position: 'relative', overflow: 'hidden',
      }}
    >
      <BackgroundDecor theme={theme} />
      <Header theme={theme} headMood={headMood} fileCount={files.length} />

      {stage === 'idle' && (
        <>
          <DropZone
            theme={theme}
            hovering={hovering}
            onDrop={onDrop} onDragOver={onDragOver} onDragLeave={onDragLeave}
            onPick={() => addFiles(3 + Math.floor(Math.random() * 4))}
            fileCount={files.length}
          />
          {files.length > 0 && (
            <FileList
              theme={theme}
              files={files}
              dragId={dragId}
              overId={overId}
              onRowDragStart={onRowDragStart}
              onRowDragOver={onRowDragOver}
              onRowDrop={onRowDrop}
              onRowDragEnd={onRowDragEnd}
              onRemove={removeFile}
              outputName={outputName}
              setOutputName={setOutputName}
              editingName={editingName}
              setEditingName={setEditingName}
              onCombine={startCombine}
              totalPages={totalPages}
              totalSizeMB={totalSizeMB}
              onAddMore={() => addFiles(2 + Math.floor(Math.random() * 3))}
              onClear={() => setFiles([])}
            />
          )}
        </>
      )}

      {stage === 'combining' && (
        <CombiningView theme={theme} progress={progress} fileCount={files.length} outputName={outputName} />
      )}

      {stage === 'done' && (
        <DoneView theme={theme} outputName={outputName} fileCount={files.length} totalPages={totalPages}
          totalSizeMB={totalSizeMB} onReset={reset} />
      )}
    </div>
  );
}

window.PdfCombinerApp = App;

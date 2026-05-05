/* Sub-components for the PDF Combiner app */

const BackgroundDecor = ({ theme }) => (
  <div aria-hidden style={{
    position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden',
  }}>
    {/* scattered pawprints */}
    {[
      { x: 4, y: 6, r: -22, s: 18, o: 0.18 },
      { x: 92, y: 12, r: 14, s: 22, o: 0.20 },
      { x: 80, y: 78, r: -8, s: 28, o: 0.16 },
      { x: 8, y: 82, r: 30, s: 20, o: 0.18 },
      { x: 50, y: 4, r: 0, s: 14, o: 0.12 },
      { x: 96, y: 50, r: 22, s: 18, o: 0.14 },
      { x: 2, y: 44, r: -18, s: 16, o: 0.14 },
    ].map((p, i) => (
      <div key={i} style={{
        position: 'absolute', left: `${p.x}%`, top: `${p.y}%`,
        transform: `rotate(${p.r}deg)`, opacity: p.o,
      }}>
        <Paw size={p.s * 2} color={theme.caramel} />
      </div>
    ))}
    {/* sleeping pup in corner */}
    <div style={{ position: 'absolute', right: 28, bottom: 18, opacity: 0.6 }}>
      <SleepingPuppy size={120} ink={theme.inkDim} stroke={1.8} />
    </div>
  </div>
);

const Header = ({ theme, headMood, fileCount }) => (
  <header style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <div style={{
        width: 64, height: 64, borderRadius: 18, background: theme.accentBg,
        border: `2px solid ${theme.cardEdge}`, display: 'grid', placeItems: 'center',
        boxShadow: `0 4px 0 ${theme.cardEdge}`,
      }}>
        <Puppy size={48} mood={headMood} ink={theme.ink} stroke={2.4} />
      </div>
      <div>
        <div style={{
          fontFamily: '"Caveat", cursive', fontSize: 38, fontWeight: 700, color: theme.ink,
          lineHeight: 1, letterSpacing: 0.5,
        }}>
          PupPDF
        </div>
        <div style={{ fontSize: 13, color: theme.inkDim, marginTop: 2 }}>
          The good-boy way to combine PDFs · up to 100+ at once
        </div>
      </div>
    </div>
    <nav style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      {['Treats', 'Tricks', 'Pricing', 'Help'].map(t => (
        <button key={t} style={{
          background: 'transparent', border: 'none', color: theme.ink,
          fontSize: 14, padding: '8px 12px', borderRadius: 8, cursor: 'inherit',
          fontFamily: 'inherit',
        }}>{t}</button>
      ))}
      <button style={{
        background: theme.ink, color: theme.cream, border: 'none',
        padding: '10px 16px', borderRadius: 999, fontSize: 14, fontWeight: 600,
        cursor: 'inherit', fontFamily: 'inherit', display: 'inline-flex', alignItems: 'center', gap: 6,
      }}>
        <Bone size={18} color={theme.caramel} />
        Sign in
      </button>
    </nav>
  </header>
);

// ---------- Drop zone ----------
const DropZone = ({ theme, hovering, onDrop, onDragOver, onDragLeave, onPick, fileCount }) => (
  <section style={{ position: 'relative', marginTop: 8 }}>
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 16 }}>
      <h1 style={{
        fontFamily: '"Caveat", cursive', fontSize: 64, lineHeight: 1, margin: 0,
        color: theme.ink, fontWeight: 700, maxWidth: '70%',
      }}>
        Fetch your PDFs.<br/>
        <span style={{ color: theme.caramel }}>We'll combine 'em.</span>
      </h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: theme.inkDim, fontSize: 13 }}>
        <Heart size={14} color={theme.caramel} />
        <span>Trained on <b style={{ color: theme.ink }}>4.2M</b> documents · paws-itively private</span>
      </div>
    </div>

    <div
      onDrop={onDrop} onDragOver={onDragOver} onDragLeave={onDragLeave}
      style={{
        position: 'relative',
        background: theme.dropBg,
        border: `2.5px dashed ${hovering ? theme.caramel : theme.cardEdge}`,
        borderRadius: 28,
        padding: '52px 36px',
        textAlign: 'center',
        transition: 'border-color .15s, transform .15s, background .15s',
        transform: hovering ? 'translateY(-2px)' : 'none',
      }}
    >
      <div style={{
        position: 'absolute', top: -28, left: 36,
        background: theme.accentBg, border: `2px solid ${theme.cardEdge}`,
        padding: '6px 14px', borderRadius: 999, fontSize: 12, fontWeight: 600,
        color: theme.ink, fontFamily: '"Caveat", cursive', fontSize: 18,
      }}>
        drop zone
      </div>
      <div style={{ position: 'absolute', top: -14, right: 40, transform: 'rotate(8deg)' }}>
        <SittingPuppy size={88} ink={theme.ink} stroke={2.2} />
      </div>

      <div style={{ display: 'grid', placeItems: 'center', marginBottom: 18 }}>
        <BoneIcon theme={theme} hovering={hovering} />
      </div>
      <div style={{ fontSize: 26, fontWeight: 600, color: theme.ink, marginBottom: 6, fontFamily: '"Caveat", cursive', fontSize: 36 }}>
        {hovering ? 'Drop it like it\'s hot 🦴' : 'Drag your PDFs here'}
      </div>
      <div style={{ fontSize: 14, color: theme.inkDim, marginBottom: 20 }}>
        or click to <button onClick={onPick} style={{
          background: 'none', border: 'none', color: theme.caramel, fontWeight: 700,
          textDecoration: 'underline', cursor: 'inherit', fontSize: 14, padding: 0, fontFamily: 'inherit',
        }}>pick from your folder</button>
        &nbsp;· up to 100+ files · 200&nbsp;MB each
      </div>
      <button onClick={onPick} style={{
        background: theme.caramel, color: theme.ink === '#F4E7D2' ? '#1F1A14' : '#FFFCF6',
        border: 'none', padding: '14px 28px', borderRadius: 999, fontWeight: 700,
        fontSize: 15, cursor: 'inherit', fontFamily: 'inherit',
        display: 'inline-flex', alignItems: 'center', gap: 10,
        boxShadow: `0 4px 0 ${theme.cardEdge}`,
      }}>
        <Paw size={18} color="#FFFCF6" /> Add PDFs
      </button>
    </div>

    {/* Feature row */}
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14, marginTop: 28 }}>
      <FeatureCard theme={theme} title="100+ at a time" body="Drag a whole pack. We won't flinch — promise." emoji="🦮" />
      <FeatureCard theme={theme} title="Reorder by drag" body="Shuffle pages like training treats. Snouts on top." emoji="🐕" />
      <FeatureCard theme={theme} title="Local & private" body="Files stay on your device. No data sniffing." emoji="🐾" />
    </div>
  </section>
);

const BoneIcon = ({ theme, hovering }) => (
  <div style={{
    width: 80, height: 80, borderRadius: 24, background: theme.accentBg,
    border: `2px solid ${theme.cardEdge}`, display: 'grid', placeItems: 'center',
    transform: hovering ? 'rotate(-8deg) scale(1.06)' : 'rotate(-4deg)',
    transition: 'transform .2s',
    boxShadow: `0 4px 0 ${theme.cardEdge}`,
  }}>
    <Bone size={48} color={theme.caramel} />
  </div>
);

const FeatureCard = ({ theme, title, body, emoji }) => (
  <div style={{
    background: theme.card, border: `1.5px solid ${theme.cardEdge}`,
    borderRadius: 18, padding: '18px 20px',
  }}>
    <div style={{ fontSize: 28, marginBottom: 6 }}>{emoji}</div>
    <div style={{ fontWeight: 700, color: theme.ink, marginBottom: 4 }}>{title}</div>
    <div style={{ fontSize: 13, color: theme.inkDim, lineHeight: 1.45 }}>{body}</div>
  </div>
);

// ---------- File list ----------
const FileList = ({
  theme, files, dragId, overId,
  onRowDragStart, onRowDragOver, onRowDrop, onRowDragEnd, onRemove,
  outputName, setOutputName, editingName, setEditingName,
  onCombine, totalPages, totalSizeMB, onAddMore, onClear,
}) => (
  <section style={{ marginTop: 28 }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Puppy size={36} mood="smile" ink={theme.ink} />
        <h2 style={{
          fontFamily: '"Caveat", cursive', fontSize: 32, margin: 0, color: theme.ink, lineHeight: 1,
        }}>
          The Pack <span style={{ color: theme.inkDim, fontSize: 22 }}>· {files.length} {files.length === 1 ? 'pup' : 'pups'}</span>
        </h2>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={onAddMore} style={{
          background: theme.card, color: theme.ink, border: `1.5px solid ${theme.cardEdge}`,
          padding: '8px 14px', borderRadius: 999, fontSize: 13, fontWeight: 600,
          cursor: 'inherit', fontFamily: 'inherit', display: 'inline-flex', alignItems: 'center', gap: 6,
        }}>+ Add more</button>
        <button onClick={onClear} style={{
          background: 'transparent', color: theme.inkDim, border: `1.5px solid transparent`,
          padding: '8px 14px', borderRadius: 999, fontSize: 13, fontWeight: 600,
          cursor: 'inherit', fontFamily: 'inherit',
        }}>Clear</button>
      </div>
    </div>

    <div style={{
      background: theme.card, border: `1.5px solid ${theme.cardEdge}`, borderRadius: 22,
      overflow: 'hidden',
    }}>
      {/* Header row */}
      <div style={{
        display: 'grid', gridTemplateColumns: '40px 30px 1fr 90px 90px 40px', gap: 12,
        padding: '12px 18px', background: theme.accentBg,
        fontSize: 11, color: theme.inkDim, textTransform: 'uppercase', letterSpacing: 0.6, fontWeight: 700,
        borderBottom: `1.5px solid ${theme.cardEdge}`,
      }}>
        <span>Order</span>
        <span></span>
        <span>Filename</span>
        <span style={{ textAlign: 'right' }}>Pages</span>
        <span style={{ textAlign: 'right' }}>Size</span>
        <span></span>
      </div>
      <div style={{ maxHeight: 320, overflowY: 'auto' }}>
        {files.map((f, i) => (
          <FileRow key={f.id} theme={theme} file={f} index={i}
            isDragging={dragId === f.id} isOver={overId === f.id}
            onDragStart={(e) => onRowDragStart(e, f.id)}
            onDragOver={(e) => onRowDragOver(e, f.id)}
            onDrop={(e) => onRowDrop(e, f.id)}
            onDragEnd={onRowDragEnd}
            onRemove={() => onRemove(f.id)}
          />
        ))}
      </div>
    </div>

    {/* Combine bar */}
    <div style={{
      marginTop: 18, background: theme.card, border: `1.5px solid ${theme.cardEdge}`, borderRadius: 22,
      padding: '18px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12, color: theme.inkDim, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>
          Output filename
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {editingName ? (
            <input
              autoFocus value={outputName}
              onChange={(e) => setOutputName(e.target.value)}
              onBlur={() => setEditingName(false)}
              onKeyDown={(e) => { if (e.key === 'Enter') setEditingName(false); }}
              style={{
                flex: 1, fontSize: 22, fontWeight: 700, color: theme.ink, border: 'none',
                background: 'transparent', outline: `2px dashed ${theme.caramel}`, borderRadius: 8,
                padding: '4px 8px', fontFamily: 'inherit',
              }} />
          ) : (
            <button
              onClick={() => setEditingName(true)}
              style={{
                background: 'transparent', border: 'none', textAlign: 'left',
                fontSize: 22, fontWeight: 700, color: theme.ink, padding: 0, cursor: 'inherit',
                fontFamily: 'inherit', display: 'inline-flex', alignItems: 'center', gap: 8,
                maxWidth: '100%', overflow: 'hidden',
              }}>
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{outputName}</span>
              <span style={{ fontSize: 12, color: theme.caramel, fontWeight: 600 }}>✎ rename</span>
            </button>
          )}
        </div>
        <div style={{ fontSize: 13, color: theme.inkDim, marginTop: 6 }}>
          ≈ {totalPages} pages · {totalSizeMB.toFixed(1)} MB combined
        </div>
      </div>
      <button
        disabled={files.length < 2}
        onClick={onCombine}
        style={{
          background: files.length < 2 ? theme.cardEdge : theme.ink,
          color: files.length < 2 ? theme.inkDim : theme.cream,
          border: 'none', padding: '16px 28px', borderRadius: 999,
          fontSize: 16, fontWeight: 700, cursor: files.length < 2 ? 'not-allowed' : 'inherit',
          fontFamily: 'inherit', display: 'inline-flex', alignItems: 'center', gap: 10,
          boxShadow: files.length < 2 ? 'none' : `0 4px 0 ${theme.cardEdge}`,
          transition: 'transform .1s',
        }}
      >
        <Bone size={20} color={theme.caramel} />
        {files.length < 2 ? 'Need 2+ files' : 'Combine the pack!'}
      </button>
    </div>
  </section>
);

const FileRow = ({ theme, file, index, isDragging, isOver, onDragStart, onDragOver, onDrop, onDragEnd, onRemove }) => (
  <div
    draggable
    onDragStart={onDragStart}
    onDragOver={onDragOver}
    onDrop={onDrop}
    onDragEnd={onDragEnd}
    style={{
      display: 'grid', gridTemplateColumns: '40px 30px 1fr 90px 90px 40px', gap: 12,
      alignItems: 'center', padding: '12px 18px',
      borderBottom: `1px solid ${theme.cardEdge}`,
      background: isOver ? theme.accentBg : 'transparent',
      opacity: isDragging ? 0.4 : 1,
      transition: 'background .12s',
    }}
  >
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      fontFamily: '"Caveat", cursive', fontSize: 22, color: theme.inkDim, fontWeight: 700,
    }}>
      <DragHandle color={theme.inkDim} /> {index + 1}
    </span>
    <PdfIcon color={theme.caramel} ink={theme.ink} />
    <div style={{ minWidth: 0 }}>
      <div style={{ fontWeight: 600, color: theme.ink, fontSize: 14, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {file.name}
      </div>
      <div style={{ fontSize: 12, color: theme.inkDim, marginTop: 2 }}>uploaded just now · ready to fetch</div>
    </div>
    <span style={{ textAlign: 'right', color: theme.ink, fontSize: 14, fontVariantNumeric: 'tabular-nums' }}>{file.pages}</span>
    <span style={{ textAlign: 'right', color: theme.ink, fontSize: 14, fontVariantNumeric: 'tabular-nums' }}>{file.size}</span>
    <button onClick={onRemove} title="Remove" style={{
      background: 'transparent', border: 'none', color: theme.inkDim, cursor: 'inherit',
      borderRadius: 999, width: 28, height: 28, display: 'grid', placeItems: 'center',
      fontSize: 18, fontFamily: 'inherit',
    }}>×</button>
  </div>
);

const DragHandle = ({ color }) => (
  <svg width="10" height="16" viewBox="0 0 10 16" fill={color}>
    <circle cx="2" cy="3" r="1.4" /><circle cx="8" cy="3" r="1.4" />
    <circle cx="2" cy="8" r="1.4" /><circle cx="8" cy="8" r="1.4" />
    <circle cx="2" cy="13" r="1.4" /><circle cx="8" cy="13" r="1.4" />
  </svg>
);

const PdfIcon = ({ color, ink }) => (
  <svg width="22" height="26" viewBox="0 0 22 26" fill="none">
    <path d="M3 2 L14 2 L20 8 L20 24 L3 24 Z" fill="#FFFCF6" stroke={ink} strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M14 2 L14 8 L20 8" fill="none" stroke={ink} strokeWidth="1.5" strokeLinejoin="round" />
    <rect x="4" y="13" width="14" height="7" rx="1.5" fill={color} />
    <text x="11" y="18.5" textAnchor="middle" fontFamily="system-ui" fontSize="5" fontWeight="800" fill="#FFFCF6">PDF</text>
  </svg>
);

// ---------- Combining ----------
const CombiningView = ({ theme, progress, fileCount, outputName }) => {
  const [frame, setFrame] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setFrame(f => 1 - f), 180);
    return () => clearInterval(t);
  }, []);
  const messages = [
    'Sniffing through pages…',
    'Teaching the pups to sit in order…',
    'Stapling with paws (carefully)…',
    'Almost there — good boy!',
    'One more sniff…',
  ];
  const msg = messages[Math.min(messages.length - 1, Math.floor(progress / (100 / messages.length)))];

  return (
    <section style={{
      marginTop: 24, background: theme.card, border: `1.5px solid ${theme.cardEdge}`,
      borderRadius: 28, padding: '64px 36px 56px', textAlign: 'center', position: 'relative', overflow: 'hidden',
    }}>
      {/* running puppy track */}
      <div style={{ position: 'relative', height: 130, marginBottom: 24 }}>
        <div style={{
          position: 'absolute', left: '8%', right: '8%', top: 110,
          height: 2, borderTop: `2px dashed ${theme.cardEdge}`,
        }} />
        <div style={{
          position: 'absolute', top: 8,
          left: `calc(${Math.max(2, Math.min(94, progress * 0.92))}% - 60px)`,
          transition: 'left .12s linear',
        }}>
          <RunningPuppy size={120} ink={theme.ink} stroke={2.2} frame={frame} />
        </div>
        {/* finish bone */}
        <div style={{ position: 'absolute', right: '4%', top: 80 }}>
          <Bone size={48} color={theme.caramel} />
        </div>
      </div>

      <h2 style={{ fontFamily: '"Caveat", cursive', fontSize: 48, margin: 0, color: theme.ink, lineHeight: 1 }}>
        Combining the pack!
      </h2>
      <div style={{ fontSize: 14, color: theme.inkDim, marginTop: 10, marginBottom: 28 }}>
        {fileCount} files → <b style={{ color: theme.ink }}>{outputName}</b>
      </div>

      {/* progress bar */}
      <div style={{
        maxWidth: 540, margin: '0 auto', height: 18, background: theme.accentBg,
        border: `1.5px solid ${theme.cardEdge}`, borderRadius: 999, overflow: 'hidden', position: 'relative',
      }}>
        <div style={{
          width: `${progress}%`, height: '100%', background: theme.caramel,
          transition: 'width .12s linear',
          backgroundImage: `repeating-linear-gradient(45deg, transparent 0 8px, rgba(255,255,255,.18) 8px 16px)`,
        }} />
      </div>
      <div style={{
        marginTop: 12, fontFamily: '"Caveat", cursive', fontSize: 24, color: theme.caramel,
      }}>
        {Math.floor(progress)}% · {msg}
      </div>
    </section>
  );
};

// ---------- Done ----------
const DoneView = ({ theme, outputName, fileCount, totalPages, totalSizeMB, onReset }) => (
  <section style={{
    marginTop: 24, background: theme.card, border: `1.5px solid ${theme.cardEdge}`,
    borderRadius: 28, padding: '52px 36px', textAlign: 'center', position: 'relative', overflow: 'hidden',
  }}>
    {/* Confetti pawprints */}
    {Array.from({ length: 12 }).map((_, i) => (
      <div key={i} style={{
        position: 'absolute',
        left: `${(i * 8 + 5) % 95}%`,
        top: `${(i * 13 + 4) % 90}%`,
        transform: `rotate(${(i * 47) % 360}deg)`, opacity: 0.25,
      }}>
        <Paw size={16 + (i % 3) * 4} color={i % 2 ? theme.caramel : theme.inkDim} />
      </div>
    ))}

    <div style={{ position: 'relative', display: 'inline-block' }}>
      <SittingPuppy size={160} ink={theme.ink} stroke={2.4} />
      {/* speech bubble */}
      <div style={{
        position: 'absolute', top: -8, right: -120, transform: 'rotate(4deg)',
        background: theme.accentBg, border: `2px solid ${theme.cardEdge}`,
        padding: '8px 16px', borderRadius: 18,
        fontFamily: '"Caveat", cursive', fontSize: 26, color: theme.ink,
      }}>
        Woof!! 🦴
      </div>
    </div>
    <h2 style={{ fontFamily: '"Caveat", cursive', fontSize: 56, margin: '12px 0 0', color: theme.ink, lineHeight: 1 }}>
      Good boy. Good PDF.
    </h2>
    <div style={{ fontSize: 14, color: theme.inkDim, marginTop: 8 }}>
      {fileCount} files merged · {totalPages} pages · {totalSizeMB.toFixed(1)} MB
    </div>

    {/* Output card */}
    <div style={{
      maxWidth: 460, margin: '28px auto 0',
      background: theme.dropBg, border: `1.5px solid ${theme.cardEdge}`, borderRadius: 18,
      padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 14, textAlign: 'left',
    }}>
      <PdfIcon color={theme.caramel} ink={theme.ink} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, color: theme.ink, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{outputName}</div>
        <div style={{ fontSize: 12, color: theme.inkDim }}>ready to fetch</div>
      </div>
      <button style={{
        background: theme.caramel, color: '#1F1A14', border: 'none',
        padding: '10px 18px', borderRadius: 999, fontWeight: 700, fontSize: 14,
        cursor: 'inherit', fontFamily: 'inherit', display: 'inline-flex', alignItems: 'center', gap: 6,
        boxShadow: `0 3px 0 ${theme.cardEdge}`,
      }}>
        <Bone size={16} color="#FFFCF6" /> Download
      </button>
    </div>

    <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 22 }}>
      <button onClick={onReset} style={{
        background: 'transparent', color: theme.ink, border: `1.5px solid ${theme.cardEdge}`,
        padding: '10px 18px', borderRadius: 999, fontWeight: 600, fontSize: 14,
        cursor: 'inherit', fontFamily: 'inherit',
      }}>Combine another pack</button>
      <button style={{
        background: 'transparent', color: theme.inkDim, border: 'none',
        padding: '10px 18px', borderRadius: 999, fontWeight: 600, fontSize: 14,
        cursor: 'inherit', fontFamily: 'inherit',
      }}>Share the leash</button>
    </div>
  </section>
);

window.BackgroundDecor = BackgroundDecor;
window.Header = Header;
window.DropZone = DropZone;
window.FileList = FileList;
window.CombiningView = CombiningView;
window.DoneView = DoneView;

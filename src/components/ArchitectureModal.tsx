import { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, FileScan, Play, RotateCcw, UploadCloud, X } from 'lucide-react';
import { FlowNode, Lang, PORTFOLIO_DATA, ProjectArtifact, ProjectItem } from '../data/portfolio';

interface ArchitectureModalProps {
  project: ProjectItem | null;
  lang: Lang;
  onClose: () => void;
}

const WORKFLOW_STAGES: Record<Lang, readonly string[]> = {
  pt: ['Aberto', 'Em Análise', 'Concluído'],
  en: ['Open', 'In Review', 'Completed'],
};

function SvgFlowDiagram({ nodes, lang }: { nodes: FlowNode[]; lang: Lang }) {
  const boxWidth = 158;
  const gap = 32;
  const totalWidth = nodes.length * boxWidth + (nodes.length - 1) * gap + 20;

  return (
    <>
      <svg
        viewBox={`0 0 ${totalWidth} 96`}
        className="flow-svg"
        role="img"
        aria-label={lang === 'pt' ? 'Diagrama de fluxo da arquitetura' : 'Architecture data flow diagram'}
      >
        <defs>
          <marker
            id="flow-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-blue)" />
          </marker>
        </defs>

        {nodes.map((node, index) => {
          const x = 10 + index * (boxWidth + gap);
          const y = 14;
          const nextX = x + boxWidth;
          return (
            <g key={node.label}>
              <rect
                x={x}
                y={y}
                width={boxWidth}
                height={68}
                rx={8}
                fill="var(--bg-surface)"
                stroke="var(--accent-blue-border)"
                strokeWidth="1.5"
              />
              <text
                x={x + boxWidth / 2}
                y={y + 29}
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="12"
                fontWeight="600"
                fontFamily="var(--font-sans)"
              >
                {node.label}
              </text>
              <text
                x={x + boxWidth / 2}
                y={y + 49}
                textAnchor="middle"
                fill="var(--text-muted)"
                fontSize="10.5"
                fontFamily="var(--font-mono)"
              >
                {node.sublabel}
              </text>

              {index < nodes.length - 1 && (
                <line
                  x1={nextX + 4}
                  y1={y + 34}
                  x2={nextX + gap - 6}
                  y2={y + 34}
                  stroke="var(--accent-blue)"
                  strokeWidth="1.75"
                  markerEnd="url(#flow-arrow)"
                />
              )}
            </g>
          );
        })}
      </svg>

      <ol className="flow-mobile-list" aria-label={lang === 'pt' ? 'Etapas do fluxo' : 'Flow stages'}>
        {nodes.map((node, index) => (
          <li key={node.label} className="flow-mobile-node">
            <span>
              {index + 1}. {node.label}
            </span>
            <span>{node.sublabel}</span>
          </li>
        ))}
      </ol>
    </>
  );
}

function WorkflowDemo({ lang }: { lang: Lang }) {
  const stages = WORKFLOW_STAGES[lang];
  const { ui } = PORTFOLIO_DATA[lang];
  const [stageIndex, setStageIndex] = useState(0);
  const [logs, setLogs] = useState<string[]>([
    lang === 'pt'
      ? '[10:00:12] PROC-2048 criado por @setor.operacional (Status: Aberto)'
      : '[10:00:12] PROC-2048 created by @ops.team (Status: Open)',
  ]);

  const advanceStage = () => {
    if (stageIndex >= stages.length - 1) return;
    const nextIndex = stageIndex + 1;
    const prevStage = stages[stageIndex];
    const nextStage = stages[nextIndex];
    const time = new Date().toLocaleTimeString(lang === 'pt' ? 'pt-BR' : 'en-US', { hour12: false });

    setStageIndex(nextIndex);
    setLogs((prev) => [
      ...prev,
      `[${time}] PUT /api/v1/processes/2048 -> ${prevStage} => ${nextStage}`,
    ]);
  };

  const resetDemo = () => {
    setStageIndex(0);
    setLogs([
      lang === 'pt'
        ? '[10:00:12] PROC-2048 reiniciado (Status: Aberto)'
        : '[10:00:12] PROC-2048 reset (Status: Open)',
    ]);
  };

  return (
    <div className="demo-box">
      <div className="demo-header-row">
        <div>
          <strong className="demo-title">{ui.workflowTitle}</strong>
          <p className="demo-desc">{ui.workflowDesc}</p>
        </div>
        <div className="demo-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={advanceStage}
            disabled={stageIndex >= stages.length - 1}
          >
            <ArrowRight size={14} aria-hidden="true" />
            <span>{stageIndex >= stages.length - 1 ? ui.finished : ui.advanceStage}</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={resetDemo}
            aria-label={ui.resetSim}
          >
            <RotateCcw size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="demo-stages">
        {stages.map((stage, idx) => {
          const stateClass = idx < stageIndex ? 'done' : idx === stageIndex ? 'active' : '';
          return (
            <div key={stage} className={`stage-pill ${stateClass}`}>
              {idx < stageIndex ? '✓ ' : ''}
              {stage}
            </div>
          );
        })}
      </div>

      <div className="audit-log" aria-live="polite">
        {logs.map((entry, idx) => (
          <div key={idx}>{entry}</div>
        ))}
      </div>
    </div>
  );
}

function BatchHrDemo({ lang }: { lang: Lang }) {
  const { ui } = PORTFOLIO_DATA[lang];
  const [processed, setProcessed] = useState(false);

  return (
    <div className="demo-box">
      <div className="demo-header-row">
        <div>
          <strong className="demo-title">{ui.batchTitle}</strong>
          <p className="demo-desc">{ui.batchDesc}</p>
        </div>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => setProcessed((prev) => !prev)}
        >
          <UploadCloud size={14} aria-hidden="true" />
          <span>{processed ? ui.batchReset : ui.batchRun}</span>
        </button>
      </div>

      <div className="audit-log" aria-live="polite">
        {!processed ? (
          <div>
            {lang === 'pt'
              ? 'Aguardando lote PDF (competencia_11_2025.zip — 42 holerites)...'
              : 'Waiting for PDF batch (payroll_11_2025.zip — 42 payslips)...'}
          </div>
        ) : (
          <>
            <div className="log-success">
              {lang === 'pt'
                ? '✓ Checksum SHA-256 validado para 42/42 arquivos PDF'
                : '✓ SHA-256 checksum verified for 42/42 PDF files'}
            </div>
            <div>
              {lang === 'pt'
                ? '→ Parser API: CPFs vinculados e metadados indexados no MySQL/PostgreSQL'
                : '→ Parser API: Employee IDs linked and metadata indexed in MySQL/PostgreSQL'}
            </div>
            <div>
              {lang === 'pt'
                ? '→ Storage: Objetos criptografados (SSE-S3) enviados para bucket privado'
                : '→ Storage: Encrypted objects (SSE-S3) uploaded to private S3 bucket'}
            </div>
            <div className="log-info">
              {lang === 'pt'
                ? '✓ Portal do Colaborador atualizado com Pre-signed URLs (TTL 120s)'
                : '✓ Employee Portal updated with Pre-signed URLs (TTL 120s)'}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function OcrDemo({ lang }: { lang: Lang }) {
  const { ui } = PORTFOLIO_DATA[lang];
  const [extracted, setExtracted] = useState(false);
  const docInputId = useId();
  const cnpjInputId = useId();
  const amountInputId = useId();

  return (
    <div className="demo-box">
      <div className="demo-header-row">
        <div>
          <strong className="demo-title">{ui.ocrTitle}</strong>
          <p className="demo-desc">{ui.ocrDesc}</p>
        </div>
        <div className="demo-actions">
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setExtracted(true)}>
            <Play size={14} aria-hidden="true" />
            <span>{ui.ocrRun}</span>
          </button>
          {extracted && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setExtracted(false)}
              aria-label={ui.ocrResetAria}
            >
              <RotateCcw size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="ocr-grid">
        <div className="ocr-source-card">
          <div className="ocr-source-head">
            <FileScan size={15} aria-hidden="true" />
            <span>documento_anexo_01.pdf</span>
          </div>
          <p className="ocr-source-body">
            NF-e Nº 004.892 | 12/11/2025
            <br />
            Tech Sul Suprimentos LTDA
            <br />
            CNPJ: 12.345.678/0001-90
            <br />
            Total: R$ 2.450,00
          </p>
        </div>

        <div>
          <div className="ocr-field">
            <label htmlFor={docInputId}>{ui.ocrDocLabel}</label>
            <input
              id={docInputId}
              readOnly
              value={extracted ? 'NF-e 004.892' : ''}
              placeholder={ui.ocrWaiting}
            />
          </div>
          <div className="ocr-field">
            <label htmlFor={cnpjInputId}>{ui.ocrCnpjLabel}</label>
            <input
              id={cnpjInputId}
              readOnly
              value={extracted ? '12.345.678/0001-90' : ''}
              placeholder={ui.ocrWaiting}
            />
          </div>
          <div className="ocr-field">
            <label htmlFor={amountInputId}>{ui.ocrAmountLabel}</label>
            <input
              id={amountInputId}
              readOnly
              value={extracted ? 'R$ 2.450,00 (12/11/2025)' : ''}
              placeholder={ui.ocrWaiting}
            />
          </div>
        </div>
      </div>

      <div aria-live="polite">
        {extracted && (
          <div className="ocr-status">
            <CheckCircle2 size={15} aria-hidden="true" />
            <span>{ui.ocrDone}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function ArtifactView({ artifact }: { artifact: ProjectArtifact }) {
  return (
    <div className="demo-box">
      <strong className="demo-title">{artifact.label}</strong>
      <pre className="artifact-block">
        <code>{artifact.code}</code>
      </pre>
    </div>
  );
}

export function ArchitectureModal({ project, lang, onClose }: ArchitectureModalProps) {
  const [activeTab, setActiveTab] = useState<'sim' | 'artifact'>('sim');
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const { ui } = PORTFOLIO_DATA[lang];

  useEffect(() => {
    setActiveTab('sim');
  }, [project]);

  useEffect(() => {
    if (!project) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocus?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div ref={panelRef} className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="project-context">{project.context}</span>
            <h3 id="modal-project-title" className="modal-title">
              {project.title} — {ui.modalSuffix}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label={ui.closeModal}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {project.flowDiagram && (
          <div className="diagram-box">
            <div className="diagram-label">{ui.diagramLabel}</div>
            <SvgFlowDiagram nodes={project.flowDiagram} lang={lang} />
          </div>
        )}

        {project.artifact && (
          <div className="modal-tabs" role="tablist" aria-label={ui.modalSuffix}>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'sim'}
              className={`modal-tab-btn ${activeTab === 'sim' ? 'active' : ''}`}
              onClick={() => setActiveTab('sim')}
            >
              {ui.tabSimulation}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'artifact'}
              className={`modal-tab-btn ${activeTab === 'artifact' ? 'active' : ''}`}
              onClick={() => setActiveTab('artifact')}
            >
              {ui.tabArtifact}
            </button>
          </div>
        )}

        {activeTab === 'artifact' && project.artifact ? (
          <ArtifactView artifact={project.artifact} />
        ) : (
          <>
            {project.demoType === 'workflow' && <WorkflowDemo lang={lang} />}
            {project.demoType === 'batch-hr' && <BatchHrDemo lang={lang} />}
            {project.demoType === 'ocr' && <OcrDemo lang={lang} />}
          </>
        )}
      </div>
    </div>
  );
}

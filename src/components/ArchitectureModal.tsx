import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, FileScan, Play, RotateCcw, UploadCloud, X } from 'lucide-react';
import { FlowNode, ProjectItem } from '../data/portfolio';

interface ArchitectureModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const WORKFLOW_STAGES = ['Aberto', 'Em Análise', 'Concluído'] as const;

function SvgFlowDiagram({ nodes }: { nodes: FlowNode[] }) {
  const boxWidth = 158;
  const gap = 32;
  const totalWidth = nodes.length * boxWidth + (nodes.length - 1) * gap + 20;

  return (
    <svg
      viewBox={`0 0 ${totalWidth} 96`}
      width="100%"
      height="96"
      role="img"
      aria-label="Diagrama de fluxo da arquitetura"
      style={{ minWidth: '580px', display: 'block' }}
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
  );
}

function WorkflowDemo() {
  const [stageIndex, setStageIndex] = useState(0);
  const [logs, setLogs] = useState<string[]>([
    '[10:00:12] PROC-2048 criado por @setor.operacional (Status: Aberto)',
  ]);

  const advanceStage = () => {
    if (stageIndex >= WORKFLOW_STAGES.length - 1) return;
    const nextIndex = stageIndex + 1;
    const prevStage = WORKFLOW_STAGES[stageIndex];
    const nextStage = WORKFLOW_STAGES[nextIndex];
    const time = new Date().toLocaleTimeString('pt-BR', { hour12: false });

    setStageIndex(nextIndex);
    setLogs((prev) => [
      ...prev,
      `[${time}] API PUT /processos/2048 -> ${prevStage} => ${nextStage} (Auditado no SQL)`,
    ]);
  };

  const resetDemo = () => {
    setStageIndex(0);
    setLogs(['[10:00:12] PROC-2048 reiniciado (Status: Aberto)']);
  };

  return (
    <div className="demo-box">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
        <div>
          <strong style={{ fontSize: '0.92rem' }}>Simulação: Fluxo de Processo #2048</strong>
          <p className="card-text" style={{ fontSize: '0.82rem' }}>
            Avance a etapa do processo para visualizar o log de auditoria gerado em tempo real.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={advanceStage}
            disabled={stageIndex >= WORKFLOW_STAGES.length - 1}
          >
            <ArrowRight size={14} aria-hidden="true" />
            <span>{stageIndex >= WORKFLOW_STAGES.length - 1 ? 'Finalizado' : 'Avançar Etapa'}</span>
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={resetDemo} aria-label="Reiniciar simulação">
            <RotateCcw size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="demo-stages">
        {WORKFLOW_STAGES.map((stage, idx) => {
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

function BatchHrDemo() {
  const [processed, setProcessed] = useState(false);

  return (
    <div className="demo-box">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
        <div>
          <strong style={{ fontSize: '0.92rem' }}>Simulação: Validação &amp; Upload em Lote (RH)</strong>
          <p className="card-text" style={{ fontSize: '0.82rem' }}>
            Simule o processamento de um lote de holerites com validação de integridade e envio ao S3.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => setProcessed((prev) => !prev)}
        >
          <UploadCloud size={14} aria-hidden="true" />
          <span>{processed ? 'Resetar Lote' : 'Simular Upload em Lote'}</span>
        </button>
      </div>

      <div className="audit-log" style={{ marginTop: '0.9rem' }}>
        {!processed ? (
          <div>Aguardando lote PDF (competencia_11_2025.zip — 42 holerites)...</div>
        ) : (
          <>
            <div style={{ color: 'var(--accent-emerald)' }}>✓ Checksum SHA-256 validado para 42/42 arquivos PDF</div>
            <div>→ Parser API: CPFs vinculados e metadados indexados no MySQL/PostgreSQL</div>
            <div>→ Storage: Objetos criptografados enviados para bucket privado AWS S3</div>
            <div style={{ color: 'var(--accent-blue)' }}>✓ Portal do Colaborador atualizado com disponibilidade imediata</div>
          </>
        )}
      </div>
    </div>
  );
}

function OcrDemo() {
  const [extracted, setExtracted] = useState(false);

  return (
    <div className="demo-box">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
        <div>
          <strong style={{ fontSize: '0.92rem' }}>Simulação: Captura &amp; Preenchimento via OCR</strong>
          <p className="card-text" style={{ fontSize: '0.82rem' }}>
            Clique em &ldquo;Simular Leitura OCR&rdquo; para extrair campos de um comprovante de exemplo.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setExtracted(true)}>
            <Play size={14} aria-hidden="true" />
            <span>Simular Leitura OCR</span>
          </button>
          {extracted && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setExtracted(false)}>
              <RotateCcw size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="ocr-grid">
        <div className="card" style={{ padding: '0.9rem', background: 'var(--bg-primary)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.5rem', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent-blue)' }}>
            <FileScan size={15} aria-hidden="true" />
            <span>documento_anexo_01.pdf</span>
          </div>
          <p style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
            NF-e Nº 004.892 | Emissão: 12/11/2025
            <br />
            Fornecedor: Tech Sul Suprimentos LTDA
            <br />
            CNPJ: 12.345.678/0001-90
            <br />
            Valor Total: R$ 2.450,00
          </p>
        </div>

        <div>
          <div className="ocr-field">
            <label>Protocolo / Documento</label>
            <input readOnly value={extracted ? 'NF-e 004.892' : ''} placeholder="Aguardando OCR..." />
          </div>
          <div className="ocr-field">
            <label>CNPJ Identificado</label>
            <input readOnly value={extracted ? '12.345.678/0001-90' : ''} placeholder="Aguardando OCR..." />
          </div>
          <div className="ocr-field" style={{ marginBottom: 0 }}>
            <label>Valor Extraído</label>
            <input readOnly value={extracted ? 'R$ 2.450,00 (12/11/2025)' : ''} placeholder="Aguardando OCR..." />
          </div>
        </div>
      </div>

      {extracted && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginTop: '0.75rem', fontSize: '0.8rem', color: 'var(--accent-emerald)', fontFamily: 'var(--font-mono)' }}>
          <CheckCircle2 size={15} aria-hidden="true" />
          <span>Campos indexados e vinculados ao processo digital via API REST.</span>
        </div>
      )}
    </div>
  );
}

export function ArchitectureModal({ project, onClose }: ArchitectureModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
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
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="project-context">{project.context}</span>
            <h3 id="modal-project-title" className="card-title" style={{ margin: '0.2rem 0 0', fontSize: '1.2rem' }}>
              {project.title} — Arquitetura &amp; Fluxo
            </h3>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Fechar modal">
            <X size={18} />
          </button>
        </div>

        {project.flowDiagram && (
          <div className="diagram-box">
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
              DIAGRAMA DE FLUXO DE DADOS
            </div>
            <SvgFlowDiagram nodes={project.flowDiagram} />
          </div>
        )}

        {project.demoType === 'workflow' && <WorkflowDemo />}
        {project.demoType === 'batch-hr' && <BatchHrDemo />}
        {project.demoType === 'ocr' && <OcrDemo />}
      </div>
    </div>
  );
}

import { AlertTriangle, ShieldAlert, X } from 'lucide-react';

export function DisclaimerContent() {
  return (
    <div style={{ display: 'grid', gap: 10, fontSize: '0.84rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
      <p style={{ margin: 0 }}>
        <strong>1. Not Legal Advice / No Compliance Guarantee:</strong> Automated remediation
        resolves structural, contrast, semantic, and markup barriers, but{' '}
        <strong>no automated tool can guarantee full ADA Title II or WCAG 2.1 AA compliance</strong>{' '}
        on its own. Educators and accessibility staff should review alt-text accuracy, captions,
        reading order, and complex STEM content before certifying compliance. AccessEd is an
        authoring aid, not legal advice or formal certification.
      </p>
      <p style={{ margin: 0 }}>
        <strong>2. Data Privacy &amp; Client-Side Processing:</strong> Course files, audits,
        Office repairs, and IndexedDB workspace saves run <strong>100% locally in your browser</strong>
        —no course files are uploaded to an AccessEd server. Exceptions: (a) if you enable{' '}
        <strong>optional BYOK AI</strong>, selected snippets or images are sent directly to your
        chosen provider (Gemini/OpenAI) under their retention and training terms; (b) offline OCR
        (<code>tesseract.js</code>) downloads English traineddata from a public CDN on first run;
        and (c) Vercel Web Analytics collects anonymous, cookie-less pageview metrics (no course
        content or PII).
      </p>
      <p style={{ margin: 0 }}>
        <strong>3. Human Review of Automated &amp; AI Output:</strong> AI-generated alt text, OCR
        transcriptions, LaTeX equations, chart data tables, and WebVTT captions may contain errors
        and should be verified by the instructor for academic accuracy before publishing.
      </p>
      <p style={{ margin: 0 }}>
        <strong>4. Keep Original Backups:</strong> AccessEd is provided &ldquo;as-is.&rdquo; Always
        retain a backup copy of your original <code>.imscc</code>, <code>.zip</code>,{' '}
        <code>.pptx</code>, <code>.docx</code>, or <code>.html</code> file before importing
        remediated packages into Canvas, Blackboard, Moodle, or D2L.
      </p>
    </div>
  );
}

export function DisclaimerPanel() {
  return (
    <section
      className="panel"
      aria-labelledby="landing-disclaimer-title"
      style={{
        padding: 20,
        marginTop: 20,
        borderColor: '#cbd5e1',
        background: '#f8fafc',
      }}
    >
      <h3
        id="landing-disclaimer-title"
        style={{
          marginTop: 0,
          marginBottom: 10,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          fontSize: '0.98rem',
          color: 'var(--text-primary)',
        }}
      >
        <ShieldAlert size={18} color="#b45309" aria-hidden="true" />
        Disclaimer, Privacy &amp; Usage Notice
      </h3>
      <DisclaimerContent />
    </section>
  );
}

export function DisclaimerModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-modal-title"
    >
      <div className="modal-card">
        <div className="modal-header">
          <h2
            id="disclaimer-modal-title"
            style={{ display: 'flex', alignItems: 'center', gap: 8 }}
          >
            <AlertTriangle size={18} color="#b45309" aria-hidden="true" />
            Disclaimer &amp; Privacy Notice
          </h2>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onClose}
            aria-label="Close disclaimer"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="modal-body">
          <DisclaimerContent />
        </div>
        <div className="modal-footer">
          <button type="button" className="btn btn-primary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

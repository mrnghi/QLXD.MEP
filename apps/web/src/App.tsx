import React, { useState } from 'react';

const MODULES = [
  '01. Dashboard', '02. Project Mgmt', '03. Schedule', '04. Daily Report', '05. Manpower',
  '06. Task Mgmt', '07. Meeting Mgmt', '08. Document Control', '09. Drawing Mgmt', '10. RFI',
  '11. Submittal', '12. Construction Progress', '13. Material Mgmt', '14. QA/QC', '15. T&C',
  '16. HSE', '17. BOQ & QS', '18. Commercial & IPC', '19. Handover', '20. AI Assistant',
];

export function App() {
  const apiBase = import.meta.env.VITE_API_BASE_URL || 'Chưa cấu hình API';
  const [status, setStatus] = useState<string>('Chưa kiểm tra kết nối');

  const checkApi = async () => {
    try {
      const res = await fetch(`${apiBase.replace(/\/+$/, '')}/api/v1/health`);
      setStatus(`Kết nối thành công (HTTP ${res.status})`);
    } catch {
      setStatus('Không kết nối được API (cần bật server backend)');
    }
  };

  return (
    <div>
      <header>
        <strong>SENIQUE MEP Construction Management</strong>
        <span className="badge" style={{ background: '#334155', color: '#fff' }}>Desktop v1.0.0</span>
      </header>
      <div className="container">
        <div className="card" style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <div>
              <div style={{ fontSize: 12, color: '#64748b' }}>API Backend URL</div>
              <div style={{ fontWeight: 600 }}>{apiBase}</div>
              <div style={{ fontSize: 12, marginTop: 4 }}>{status}</div>
            </div>
            <button onClick={checkApi} style={{ padding: '8px 14px', borderRadius: 6, border: 0, background: '#0f172a', color: '#fff', cursor: 'pointer' }}>
              Kiểm tra API
            </button>
          </div>
        </div>
        <div className="grid">
          {MODULES.map((m) => (
            <div className="card" key={m}>
              <div style={{ fontWeight: 600 }}>{m}</div>
              <div style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>Sẵn sàng kết nối backend</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

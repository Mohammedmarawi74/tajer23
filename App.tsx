
import React, { useState, useRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { Canvas } from './components/Canvas';
import { AppState } from './types';
import { DEFAULT_CONTENT, THEMES } from './constants';
import * as htmlToImage from 'html-to-image';
import { ZoomIn, ZoomOut, Maximize2, Layers } from 'lucide-react';
import './styles.css';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    content: DEFAULT_CONTENT,
    theme: THEMES[0],
    customCSS: `/* مثال: تغيير نمط البطاقات */\n.feature-card {\n  backdrop-filter: blur(20px);\n  background: rgba(255,255,255,0.03);\n}`,
    logo: null,
    logoName: null,
    showWaves: true,
    showTyping: false,
    aspectRatio: 'square',
    zoom: 0.5
  });

  const canvasRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    if (!canvasRef.current) return;
    setIsExporting(true);
    try {
      // Ensure we export at full scale regardless of zoom
      const dataUrl = await htmlToImage.toPng(canvasRef.current, {
        quality: 1,
        pixelRatio: 2,
      });
      const link = document.createElement('a');
      link.download = `radar-investor-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Export failed', err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar Controls */}
      <Sidebar state={state} setState={setState} onExport={handleExport} />

      {/* Main Workspace Area */}
      <div className="main-workspace">

        {/* Top Navbar (Canva Style) */}
        <div className="top-navbar">
          <div className="nav-info">
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <Layers size={16} />
              <span>مشروع جديد / {state.aspectRatio === 'square' ? '1080x1080' : '1080x1350'}</span>
            </div>
          </div>

          <div className="zoom-controls">
            <div className="zoom-buttons">
              <button
                onClick={() => setState(p => ({ ...p, zoom: Math.max(0.1, p.zoom - 0.1) }))}
                className="zoom-button"
              >
                <ZoomOut size={16} />
              </button>
              <span className="zoom-level">
                {Math.round(state.zoom * 100)}%
              </span>
              <button
                onClick={() => setState(p => ({ ...p, zoom: Math.min(1.5, p.zoom + 0.1) }))}
                className="zoom-button"
              >
                <ZoomIn size={16} />
              </button>
            </div>
            <button
              onClick={() => setState(p => ({ ...p, zoom: 0.5 }))}
              className="fit-button"
              title="احتواء الشاشة"
            >
              <Maximize2 size={18} />
            </button>
          </div>
        </div>

        {/* Scrollable Workspace Container */}
        <div className="workspace-scroll-area">

          {/* Zoom Wrapper */}
          <div
            style={{
              transform: `scale(${state.zoom})`,
              transformOrigin: 'top center',
              transition: 'transform 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
            className="zoom-wrapper"
          >
            <Canvas state={state} ref={canvasRef} />

            {/* Export Overlay */}
            {isExporting && (
              <div className="export-overlay">
                <div className="export-spinner" />
                <h2 className="export-title">جاري المعالجة...</h2>
                <p className="export-description">يتم الآن تحويل التصميم إلى صورة PNG بجودة 4K</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Toolbar (Bottom) */}
        <div className="bottom-toolbar">
          RADAR INVESTOR // HIGH_PRECISION_ENGINE // v.2.5.0
        </div>
      </div>
    </div>
  );
};

export default App;

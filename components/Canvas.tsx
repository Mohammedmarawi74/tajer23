import React, { forwardRef } from 'react';
import { AppState } from '../types';
import { IconRenderer } from './IconRenderer';
import { useTypingEffect } from '../hooks/useTypingEffect';

interface CanvasProps {
  state: AppState;
}

export const Canvas = forwardRef<HTMLDivElement, CanvasProps>(({ state }, ref) => {
  const { content, theme, logo, showWaves, showTyping, customCSS, aspectRatio } = state;

  const canvasHeight = aspectRatio === 'square' ? 1080 : 1350;
  const typedTitle = useTypingEffect(content.title, 60, showTyping);
  const typedSubtitle = useTypingEffect(content.subtitle, 40, showTyping);

  return (
    <div
      ref={ref}
      id="export-canvas"
      className="canvas-container"
      style={{
        height: `${canvasHeight}px`,
        backgroundColor: theme.background,
        fontFamily: "'IBM Plex Sans Arabic', sans-serif"
      }}
    >
      {/* Custom Scoped CSS */}
      <style>{`
        #export-canvas { ${customCSS} }
        .feature-item:hover {
          box-shadow: 0 0 25px ${theme.glowColor};
          border-color: ${theme.primary};
          transform: translateY(-5px);
        }
      `}</style>

      {/* Background Animated Waves */}
      {showWaves && (
        <div className="background-waves">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" className="waves-svg">
            <path d="M0,500 C200,400 300,600 500,500 C700,400 800,600 1000,500 L1000,1000 L0,1000 Z" fill={theme.primary} fillOpacity="0.1">
              <animate attributeName="d" dur="10s" repeatCount="indefinite" values="
                M0,500 C200,400 300,600 500,500 C700,400 800,600 1000,500 L1000,1000 L0,1000 Z;
                M0,500 C200,600 300,400 500,500 C700,600 800,400 1000,500 L1000,1000 L0,1000 Z;
                M0,500 C200,400 300,600 500,500 C700,400 800,600 1000,500 L1000,1000 L0,1000 Z
              " />
            </path>
          </svg>
        </div>
      )}

      {/* Main Content Card */}
      <div
        className="content-card"
        style={{
          backgroundColor: theme.cardBg,
          boxShadow: `0 0 60px ${theme.glowColor}`,
          minHeight: `${canvasHeight - 160}px`
        }}
      >
        {/* Header Section */}
        <div className="card-header">
          <h1 className="card-title" style={{ color: theme.textColor }}>
            {typedTitle}
          </h1>
          <p className="card-subtitle" style={{ color: theme.textColor }}>
            {typedSubtitle}
          </p>
        </div>

        {/* Features Grid */}
        <div className="features-grid">
          {content.features.map((feature, idx) => (
            <div
              key={feature.id}
              className="feature-item"
              style={{ color: theme.primary }}
            >
              <div
                className="feature-icon-wrapper"
                style={{ backgroundColor: `${theme.primary}15`, color: theme.primary }}
              >
                <IconRenderer name={feature.icon} className="w-10 h-10" />
              </div>
              <div className="feature-content">
                <h3 className="feature-item-title" style={{ color: theme.textColor }}>
                  {feature.title}
                </h3>
                <p className="feature-item-description" style={{ color: theme.textColor }}>
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Logo/Branding Footer */}
        <div className="card-footer">
          <div className="footer-brand">
            <div className="footer-indicator" style={{ backgroundColor: theme.primary }} />
            <span className="footer-text">RADAR INVESTOR</span>
          </div>
          {logo ? (
            <img src={logo} alt="Logo" className="footer-logo-image" />
          ) : (
            <div className="footer-logo">
              <span style={{ color: theme.primary }}>رادار</span>
              <span className="text-white">المستثمر</span>
            </div>
          )}
        </div>
      </div>

      {/* Slide Index UI */}
      <div className="slide-index">
        01 / 05
      </div>
    </div>
  );
});

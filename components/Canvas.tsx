import React, { forwardRef } from 'react';
import { AppState } from '../types';
import { IconRenderer } from './IconRenderer';
import { useTypingEffect } from '../hooks/useTypingEffect';
import { ARABIC_FONT_FAMILY } from '../constants';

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
        fontFamily: ARABIC_FONT_FAMILY
      }}
    >
      {/* Custom Scoped CSS */}
      <style>{`
        #export-canvas { ${customCSS} }
        .feature-item:hover {
          box-shadow: 0 12px 40px ${theme.glowColor};
          border-color: ${theme.primary};
          transform: translateY(-8px);
        }
      `}</style>

      {/* Background Gradient Accent */}
      {showWaves && (
        <div className="background-gradient-accent">
          <div 
            className="gradient-orb gradient-orb-1"
            style={{ backgroundColor: `${theme.primary}10` }}
          />
          <div 
            className="gradient-orb gradient-orb-2"
            style={{ backgroundColor: `${theme.primary}08` }}
          />
        </div>
      )}

      {/* Main Content Card */}
      <div
        className="content-card-modern"
        style={{
          backgroundColor: theme.cardBg,
          boxShadow: `0 20px 60px ${theme.glowColor}`,
          minHeight: `${canvasHeight - 160}px`
        }}
      >
        {/* Decorative Top Border */}
        <div 
          className="card-top-accent"
          style={{ backgroundColor: theme.primary }}
        />

        {/* Header Section */}
        <div className="card-header-modern">
          <div className="title-badge-wrapper">
            <span 
              className="title-badge"
              style={{ 
                backgroundColor: `${theme.primary}15`, 
                color: theme.primary,
                borderColor: `${theme.primary}30`
              }}
            >
              التاجر الرقمي
            </span>
          </div>
          <h1 className="card-title-modern" style={{ color: theme.textColor }}>
            {typedTitle}
          </h1>
          <p className="card-subtitle-modern" style={{ color: theme.textColor }}>
            {typedSubtitle}
          </p>
        </div>

        {/* Features Grid */}
        <div className="features-grid-modern">
          {content.features.map((feature, idx) => (
            <div
              key={feature.id}
              className="feature-item-modern"
              style={{
                borderColor: `${theme.primary}60`,
                boxShadow: `0 12px 48px ${theme.glowColor}60, inset 0 1px 0 ${theme.primary}20`,
                background: `linear-gradient(135deg, rgba(37,99,235,0.08) 0%, rgba(255,255,255,0.02) 100%)`
              }}
            >
              <div
                className="feature-icon-wrapper-modern"
                style={{ 
                  backgroundColor: `${theme.primary}15`, 
                  color: theme.primary,
                  boxShadow: `0 8px 24px ${theme.glowColor}`
                }}
              >
                <IconRenderer name={feature.icon} className="w-10 h-10" />
              </div>
              <div className="feature-content-modern">
                <h3 className="feature-item-title-modern" style={{ color: theme.textColor }}>
                  {feature.title}
                </h3>
                <p className="feature-item-description-modern" style={{ color: theme.textColor }}>
                  {feature.description}
                </p>
              </div>
              <div 
                className="feature-number"
                style={{ 
                  color: theme.primary,
                  borderColor: `${theme.primary}30`
                }}
              >
                {idx + 1}
              </div>
            </div>
          ))}
        </div>

        {/* Logo/Branding Footer */}
        <div className="card-footer-modern">
          <div className="footer-brand-modern">
            <div
              className="footer-indicator-modern"
              style={{ backgroundColor: theme.primary }}
            />
           <span 
  className="footer-text-modern" 
  style={{ 
    color: theme.textColor, 
    fontWeight: 'bold', 
    WebkitTextStroke: `1px ${theme.textColor}` 
  }}
>
  منصة التاجر
</span>

          </div>
          <div className="footer-logo-modern">
            <span style={{ color: theme.textColor }}>dtajer.com</span>
          </div>
        </div>
      </div>

      {/* Slide Index UI */}
      <div 
        className="slide-index-modern"
        style={{ 
          backgroundColor: `${theme.background}E8`,
          borderColor: `${theme.primary}30`,
          color: theme.textColor
        }}
      >
        <span style={{ color: theme.primary }}>01</span> / 05
      </div>
    </div>
  );
});

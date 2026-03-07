import React, { useState } from 'react';
import { Layout, Palette, Code, Type, Image, Sparkles, Download, Upload, Plus, Trash2, Maximize, Square, X } from 'lucide-react';
import { AppState, Theme, AspectRatio } from '../types';
import { THEMES } from '../constants';

interface SidebarProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  onExport: () => void;
}

const AVAILABLE_LOGOS = [
  { id: 'logo-1', name: 'الشعار 1', src: '/logooo/logo-1.png' },
  { id: 'logo-2', name: 'الشعار 2', src: '/logooo/logo-2.png' },
  { id: 'logo-3', name: 'الشعار 3', src: '/logooo/logo-3.png' },
  { id: 'logo-4', name: 'الشعار 4', src: '/logooo/logo-4.png' },
];

export const Sidebar: React.FC<SidebarProps> = ({ state, setState, onExport }) => {
  const [activeTab, setActiveTab] = useState<'content' | 'theme' | 'css'>('content');

  const updateContent = (field: string, value: any) => {
    setState(prev => ({
      ...prev,
      content: { ...prev.content, [field]: value }
    }));
  };

  const addFeature = () => {
    const newFeature = {
      id: Math.random().toString(36).substr(2, 9),
      title: "ميزة جديدة",
      description: "اضف وصفاً احترافياً هنا",
      icon: "Sparkles"
    };
    setState(prev => ({
      ...prev,
      content: { ...prev.content, features: [...prev.content.features, newFeature] }
    }));
  };

  const removeFeature = (id: string) => {
    setState(prev => ({
      ...prev,
      content: { ...prev.content, features: prev.content.features.filter(f => f.id !== id) }
    }));
  };

  const updateFeature = (id: string, field: string, value: string) => {
    setState(prev => ({
      ...prev,
      content: {
        ...prev.content,
        features: prev.content.features.map(f => f.id === id ? { ...f, [field]: value } : f)
      }
    }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setState(prev => ({ 
          ...prev, 
          logo: event.target?.result as string,
          logoName: null
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelectLogo = (logoSrc: string, logoName: string) => {
    setState(prev => ({
      ...prev,
      logo: logoSrc,
      logoName: logoName
    }));
  };

  const handleRemoveLogo = () => {
    setState(prev => ({
      ...prev,
      logo: null,
      logoName: null
    }));
  };

  return (
    <div className="sidebar">
      {/* Branding */}
      <div className="sidebar-header">
        <div className="sidebar-branding">
          <div className="sidebar-brand-icon">
            <Sparkles className="text-emerald-500 w-5 h-5" />
          </div>
          <span>رادار المصمم</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="sidebar-tabs">
        {[
          { id: 'content', icon: Type, label: 'المحتوى' },
          { id: 'theme', icon: Palette, label: 'النمط' },
          { id: 'css', icon: Code, label: 'CSS' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`sidebar-tab ${activeTab === tab.id ? 'sidebar-tab-active' : 'sidebar-tab-content'}`}
          >
            <tab.icon size={18} />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Scrollable Area */}
      <div className="sidebar-scroll-area custom-scrollbar">

        {activeTab === 'content' && (
          <div className="space-y-6">
            <div className="aspect-ratio-section">
              <label className="aspect-ratio-label">أبعاد التصميم</label>
              <div className="aspect-ratio-buttons">
                <button
                  onClick={() => setState(prev => ({ ...prev, aspectRatio: 'square' }))}
                  className={`aspect-ratio-button ${state.aspectRatio === 'square' ? 'aspect-ratio-button-active' : ''}`}
                >
                  <Square size={14} /> <span className="text-xs">مربع</span>
                </button>
                <button
                  onClick={() => setState(prev => ({ ...prev, aspectRatio: 'portrait' }))}
                  className={`aspect-ratio-button ${state.aspectRatio === 'portrait' ? 'aspect-ratio-button-active' : ''}`}
                >
                  <Maximize size={14} /> <span className="text-xs">طولاني</span>
                </button>
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">العنوان الرئيسي</label>
              <textarea
                value={state.content.title}
                onChange={(e) => updateContent('title', e.target.value)}
                className="textarea-field"
              />
            </div>
            <div className="input-group">
              <label className="input-label">العنوان الفرعي</label>
              <textarea
                value={state.content.subtitle}
                onChange={(e) => updateContent('subtitle', e.target.value)}
                className="textarea-field"
              />
            </div>

            <div className="sidebar-section">
              <div className="features-header">
                <label className="features-title">البطاقات (Cards)</label>
                <button onClick={addFeature} className="add-feature-button">
                  <Plus size={20} />
                </button>
              </div>
              {state.content.features.map((feature) => (
                <div key={feature.id} className="feature-card-editor group">
                  <button
                    onClick={() => removeFeature(feature.id)}
                    className="delete-feature-button"
                  >
                    <Trash2 size={14} />
                  </button>
                  <input
                    value={feature.title}
                    onChange={(e) => updateFeature(feature.id, 'title', e.target.value)}
                    className="feature-title-input"
                    placeholder="عنوان الميزة"
                  />
                  <textarea
                    value={feature.description}
                    onChange={(e) => updateFeature(feature.id, 'description', e.target.value)}
                    className="feature-desc-input"
                    placeholder="وصف الميزة"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'theme' && (
          <div className="sidebar-section">
            <div className="theme-grid">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setState(prev => ({ ...prev, theme: t }))}
                  className={`theme-option ${state.theme.id === t.id ? 'theme-option-active' : ''}`}
                >
                  <div className="theme-preview" style={{ background: t.primary }} />
                  <div className="theme-info">
                    <p className="theme-name">{t.name}</p>
                    <p className="theme-description">مزيج من {t.primary}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Logo Selection Section */}
            <div className="upload-section">
              <div className="flex justify-between items-center mb-3">
                <label className="upload-label" style={{ margin: 0 }}>شعار المنصة (Logo)</label>
                {state.logo && (
                  <button 
                    onClick={handleRemoveLogo} 
                    className="remove-logo-button"
                    style={{ position: 'relative', top: 'auto', left: 'auto' }}
                  >
                    <X size={14} />
                    <span style={{ marginRight: '4px' }}>إزالة الشعار</span>
                  </button>
                )}
              </div>
              
              {/* Pre-made Logos Grid */}
              <div className="logos-grid">
                {AVAILABLE_LOGOS.map((logoOption) => (
                  <button
                    key={logoOption.id}
                    onClick={() => handleSelectLogo(logoOption.src, logoOption.name)}
                    className={`logo-option ${state.logoName === logoOption.name ? 'logo-option-active' : ''}`}
                  >
                    <img src={logoOption.src} alt={logoOption.name} className="logo-option-image" />
                    <span className="logo-option-name">{logoOption.name}</span>
                  </button>
                ))}
              </div>

              {/* Divider */}
              <div className="logo-divider">
                <span>أو</span>
              </div>

              {/* Custom Logo Upload */}
              <div className="upload-area">
                {state.logo && !state.logoName ? (
                  <img src={state.logo} alt="Uploaded" className="uploaded-image" />
                ) : (
                  <>
                    <Upload className="text-gray-500" size={24} />
                    <span className="upload-placeholder">رفع شعار مخصص</span>
                  </>
                )}
                <input 
                  type="file" 
                  onChange={handleLogoUpload} 
                  className="upload-input" 
                  accept="image/*" 
                  disabled={!!state.logoName}
                />
              </div>
              {state.logoName && (
                <p className="logo-selected-hint">تم اختيار شعار من القائمة. لرفع شعار مخصص، قم بإزالة الشعار الحالي أولاً.</p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'css' && (
          <div className="sidebar-section">
            <textarea
              value={state.customCSS}
              onChange={(e) => setState(prev => ({ ...prev, customCSS: e.target.value }))}
              placeholder="/* أضف كود CSS المخصص هنا */"
              className="css-editor"
              dir="ltr"
            />
          </div>
        )}
      </div>

      {/* Footer Export Button */}
      <div className="sidebar-footer">
        <button
          onClick={onExport}
          className="export-button"
        >
          <Download size={20} />
          <span>حفظ كـ PNG عالية الدقة</span>
        </button>
      </div>
    </div>
  );
};


export interface SlideContent {
  title: string;
  subtitle: string;
  features: {
    id: string;
    title: string;
    description: string;
    icon: string;
  }[];
}

export type AspectRatio = 'square' | 'portrait';

export interface Theme {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  background: string;
  cardBg: string;
  textColor: string;
  glowColor: string;
}

export interface AppState {
  content: SlideContent;
  theme: Theme;
  customCSS: string;
  logo: string | null;
  logoName: string | null;
  showWaves: boolean;
  showTyping: boolean;
  aspectRatio: AspectRatio;
  zoom: number;
}

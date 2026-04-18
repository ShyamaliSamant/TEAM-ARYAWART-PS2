import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const SCREEN_WIDTH = width;
export const SCREEN_HEIGHT = height;

export const DEFECT_TYPES = [
  'Normal',
  'Crack',
  'Bearing Failure',
  'Misalignment',
  'Imbalance',
  'Looseness',
];

export const NAV_LINKS = [
  { path: '/', label: 'Home', icon: 'home' },
  { path: '/demo', label: 'Dashboard', icon: 'activity' },
  { path: '/technician', label: 'Technician', icon: 'cpu' },
  { path: '/logs', label: 'Logs', icon: 'file-text' },
  { path: '/about', label: 'About', icon: 'info' },
];

export const MODE_COLORS = {
  AUTO: { color: '#00ff88', bg: '#00ff8820', border: '#00ff8840' },
  ADAPTIVE: { color: '#ffdd00', bg: '#ffdd0020', border: '#ffdd0040' },
  CRITICAL: { color: '#ff3366', bg: '#ff336620', border: '#ff336640' },
};

export const RISK_CONFIG = {
  NORMAL: {
    label: 'NORMAL',
    color: '#00ff88',
    bg: '#00ff8815',
    border: '#00ff8830',
  },
  ELEVATED: {
    label: 'ELEVATED',
    color: '#ffdd00',
    bg: '#ffdd0015',
    border: '#ffdd0030',
  },
  CRITICAL: {
    label: 'CRITICAL',
    color: '#ff3366',
    bg: '#ff336615',
    border: '#ff336630',
  },
};

export const STATUS_STYLE = {
  Normal: { color: '#00ff88', bg: '#00ff8810' },
  Warning: { color: '#ffdd00', bg: '#ffdd0010' },
  Critical: { color: '#ff3366', bg: '#ff336610' },
};

export const TWIN_CONFIG = {
  normal: {
    color: '#00ff88',
    glow: '#00ff8840',
    ringColor: '#00ff88',
    label: 'NORMAL',
    pulseScale: [1, 1.02, 1],
    pulseDuration: 3,
  },
  vibrating: {
    color: '#ffdd00',
    glow: '#ffdd0040',
    ringColor: '#ffdd00',
    label: 'VIBRATING',
    pulseScale: [1, 1.04, 0.98, 1.03, 1],
    pulseDuration: 0.4,
  },
  critical: {
    color: '#ff3366',
    glow: '#ff336650',
    ringColor: '#ff3366',
    label: 'CRITICAL',
    pulseScale: [1, 1.06, 0.96, 1.05, 1],
    pulseDuration: 0.25,
  },
};

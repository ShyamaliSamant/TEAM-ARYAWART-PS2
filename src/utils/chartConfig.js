import { SCREEN_WIDTH } from './constants';

export const getChartConfig = (color = '#00ff88') => {
  return {
    backgroundColor: '#080c14',
    backgroundGradientFrom: '#080c14',
    backgroundGradientTo: '#0d1424',
    color: () => color,
    strokeWidth: 2,
    barPercentage: 0.5,
    useShadowColorFromDataset: true,
    chartWidth: SCREEN_WIDTH - 32,
  };
};

export const lineChartConfig = (color = '#00ff88') => ({
  ...getChartConfig(color),
  decimalPlaces: 2,
  style: {
    borderRadius: 12,
    paddingHorizontal: 16,
  },
});

export const barChartConfig = (color = '#00ff88') => ({
  ...getChartConfig(color),
  style: {
    borderRadius: 12,
    paddingHorizontal: 16,
  },
});

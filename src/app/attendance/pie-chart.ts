import { init, use } from 'echarts/core';
import { PieChart } from 'echarts/charts';
import { LegendComponent, TooltipComponent } from 'echarts/components';
import { LabelLayout } from 'echarts/features';
import { SVGRenderer } from 'echarts/renderers';

// Only the parts a pie needs. This file is loaded on demand, so ECharts is not in the first download.
use([PieChart, LegendComponent, TooltipComponent, LabelLayout, SVGRenderer]);
export const createChart = (el: HTMLElement) => init(el, undefined, { renderer: 'svg' });

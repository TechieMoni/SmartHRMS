import { AfterViewInit, Component, ElementRef, Input, NgZone, OnChanges, OnDestroy, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import type { EChartsType } from 'echarts/core';

/** `color` is a CSS colour or one of the --viz-* variables. */
export interface Slice { label: string; value: number; text: string; color: string; }

/** The ECharts settings for a pie. A slice with no value stays in the legend but gets no label. */
export function pieOption(slices: Slice[], look: { ink: string; surface: string; font: string; color: (c: string) => string }) {
  const text = (name: string) => slices.find(s => s.label === name)?.text ?? '';
  return {
    textStyle: { fontFamily: look.font },
    tooltip: { trigger: 'item', confine: true, backgroundColor: look.surface, borderColor: look.ink + '33', textStyle: { color: look.ink, fontSize: 13 }, formatter: (p: { name: string; percent: number; marker: string }) => `${p.marker}${p.name}: <b>${text(p.name)}</b> (${Math.round(p.percent)}%)` },
    legend: { bottom: 0, icon: 'circle', itemWidth: 10, itemHeight: 10, itemGap: 16, textStyle: { color: look.ink, fontSize: 12 }, inactiveColor: look.ink + '66' },
    series: [{
      type: 'pie', radius: '62%', center: ['50%', '43%'], startAngle: 90, avoidLabelOverlap: true,
      label: { color: look.ink, fontSize: 12, lineHeight: 16, formatter: (p: { name: string; percent: number }) => `${p.name}\n${Math.round(p.percent)}%` },
      labelLine: { length: 10, length2: 8 },
      emphasis: { scaleSize: 6, itemStyle: { shadowBlur: 12, shadowColor: 'rgba(0, 0, 0, 0.4)' } },
      data: slices.map(s => ({ name: s.label, value: s.value, itemStyle: { color: look.color(s.color), borderColor: look.surface, borderWidth: s.value && slices.filter(x => x.value).length > 1 ? 2 : 0 }, label: { show: s.value > 0 }, labelLine: { show: s.value > 0 } }))
    }]
  };
}

/** An ECharts pie with labels, legend and tooltip. */
@Component({
  selector: 'app-pie', standalone: true, imports: [CommonModule], template: `
  <div class="flex h-full flex-col rounded-2xl border border-ink/10 p-4">
    <h3 class="text-sm font-extrabold">{{ title }}</h3>
    <ng-content></ng-content>
    <div #chart class="mt-2 h-56 w-full" role="img" [attr.aria-label]="summary" [hidden]="!total || failed"></div>
    <p *ngIf="!total || failed" class="mt-4 grid h-32 place-items-center rounded-xl bg-paper px-4 text-center text-sm text-ink/70">{{ failed ? summary : empty }}</p>
  </div>` })
export class PieComponent implements OnChanges, AfterViewInit, OnDestroy {
  @Input() title = ''; @Input() empty = 'Nothing to show.'; @Input() slices: Slice[] = [];
  @ViewChild('chart') private box!: ElementRef<HTMLElement>;
  private zone = inject(NgZone); private chart?: EChartsType; private watcher?: ResizeObserver; private gone = false;
  total = 0; summary = ''; failed = false;

  ngOnChanges() { this.total = this.slices.reduce((n, s) => n + s.value, 0); this.summary = `${this.title}. ${this.slices.map(s => `${s.label}: ${s.text}`).join('. ')}`; this.draw(); }
  async ngAfterViewInit() {
    try {
      const { createChart } = await import('./pie-chart'); if (this.gone) return;
      this.zone.runOutsideAngular(() => { this.chart = createChart(this.box.nativeElement); this.watcher = new ResizeObserver(() => this.chart?.resize()); this.watcher.observe(this.box.nativeElement); });
      this.draw();
    } catch { this.failed = true; } // The chart file could not be loaded, so the figures are shown as text
  }
  ngOnDestroy() { this.gone = true; this.watcher?.disconnect(); this.chart?.dispose(); }
  private draw() {
    if (!this.chart) return;
    // ECharts cannot read CSS variables, so the colours of the current theme are looked up here
    const css = getComputedStyle(this.box.nativeElement), read = (v: string) => css.getPropertyValue(v).trim(), hex = (v: string) => '#' + read(v).split(/\s+/).map(n => (+n).toString(16).padStart(2, '0')).join('');
    const option = pieOption(this.slices, { ink: hex('--c-ink'), surface: hex('--surface'), font: css.fontFamily, color: c => /^var\((.+)\)$/.test(c) ? read(c.slice(4, -1)) : c });
    this.zone.runOutsideAngular(() => this.chart!.setOption({ ...option, animation: !matchMedia('(prefers-reduced-motion: reduce)').matches } as Parameters<EChartsType['setOption']>[0]));
  }
}

import type { jsPDF } from 'jspdf';
import type { Line, Run } from './payroll.service';

/** ₹3,25,000 style. */
export const inr = (n: number, sign = '₹') => (n < 0 ? '-' : '') + sign + Math.abs(n).toLocaleString('en-IN', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });

/** The rows on a payslip, used by both the popup and the PDF. Optional items appear only when they have an amount this month or, when `year` is given, earlier in the year. */
export function payslipRows(l: Line, year: Line[] = [l]) {
  const rows = (list: [string, keyof Line, boolean?][]) => list.map(([label, k, always]) => ({ label, always, value: l[k] as number, ytd: year.reduce((n, x) => n + ((x[k] as number) || 0), 0) })).filter(r => r.always || r.value || r.ytd);
  const earnings = rows([['Basic', 'basic', true], ['House rent allowance', 'hra', true], ['Other allowances', 'other', true], ['Bonus', 'bonus'], ['Expense reimbursement', 'reimb']]);
  const deductions = rows([['Provident fund (PF)', 'pf', true], ['ESI', 'esi'], ['Professional tax', 'pt'], ['Income tax (TDS)', 'tds', true], [l.lopDays ? `Loss of pay (${l.lopDays} ${l.lopDays === 1 ? 'day' : 'days'})` : 'Loss of pay', 'lopAmt'], ['Other deduction', 'otherDed']]);
  const sum = (r: { value: number }[]) => r.reduce((n, x) => n + x.value, 0);
  return { earnings, deductions, earned: sum(earnings), deducted: sum(deductions) };
}

const ONES = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
const words = (n: number): string => n < 20 ? ONES[n] : n < 100 ? `${TENS[Math.floor(n / 10)]} ${ONES[n % 10]}`.trim()
  : ([[1e7, 'Crore'], [1e5, 'Lakh'], [1e3, 'Thousand'], [100, 'Hundred']] as [number, string][]).filter(([d]) => n >= d).slice(0, 1).map(([d, w]) => `${words(Math.floor(n / d))} ${w} ${words(n % d)}`.trim())[0];
/** 62050.5 -> "Rupees Sixty Two Thousand Fifty and Fifty Paise Only" */
export function inWords(n: number) {
  const paise = Math.round(Math.abs(n) * 100), r = Math.floor(paise / 100), p = paise % 100;
  return `${n < 0 ? 'Minus ' : ''}Rupees ${r ? words(r) : 'Zero'}${p ? ` and ${words(p)} Paise` : ''} Only`;
}

export interface PayslipInfo { company: string; month: string; line: Line; /** This payslip and the paid ones before it in the same financial year. */ year: Line[]; status: Run['status']; employeeId: string; email: string; joined: string; }

type Rgb = [number, number, number];
const BRAND: Rgb = [91, 61, 245], INK: Rgb = [23, 19, 46], GREY: Rgb = [98, 94, 118], LINE: Rgb = [208, 203, 228], SOFT: Rgb = [246, 244, 254], HEAD: Rgb = [230, 225, 252], SUN: Rgb = [255, 201, 60], PALE: Rgb = [222, 216, 255], WHITE: Rgb = [255, 255, 255];

/** Draws a one-page A4 payslip. */
export function drawPayslip(doc: jsPDF, i: PayslipInfo) {
  const L = 14, W = 182, R = L + W, l = i.line, rows = payslipRows(l, i.year);
  const money = (n: number) => n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const font = (size: number, bold = false) => { doc.setFont('helvetica', bold ? 'bold' : 'normal'); doc.setFontSize(size); };
  const text = (t: string, x: number, y: number, o: { size?: number; bold?: boolean; color?: Rgb; align?: 'right' | 'center' } = {}) => { font(o.size ?? 9, o.bold); doc.setTextColor(...(o.color ?? INK)); doc.text(t, x, y, { align: o.align ?? 'left' }); };
  /** Long text gets smaller and uses two lines, so names are not cut off. */
  const fit = (t: string, max: number, size: number, small: number, bold = false) => { font(size, bold); if (doc.getTextWidth(t) <= max) return { size, lines: [t] }; font(small, bold); return { size: small, lines: (doc.splitTextToSize(t, max) as string[]).slice(0, 2) }; };
  const box = (x: number, y: number, w: number, h: number, c: Rgb) => { doc.setFillColor(...c); doc.rect(x, y, w, h, 'F'); };
  const rule = (x1: number, y1: number, x2: number, y2: number, c = LINE) => { doc.setDrawColor(...c); doc.setLineWidth(0.25); doc.line(x1, y1, x2, y2); };
  const frame = (x: number, y: number, w: number, h: number) => { doc.setDrawColor(...LINE); doc.setLineWidth(0.25); doc.rect(x, y, w, h); };
  /** The built-in PDF fonts have no rupee sign, so it is drawn. h = height of a capital letter. */
  const rupee = (x: number, base: number, h: number, c: Rgb) => {
    const top = base - h; doc.setDrawColor(...c); doc.setLineWidth(h * 0.13); doc.setLineCap('butt'); doc.setLineJoin('miter');
    doc.line(x, top + h * 0.065, x + h * 0.68, top + h * 0.065); doc.line(x, top + h * 0.3, x + h * 0.68, top + h * 0.3);
    doc.lines([[h * 0.2, 0], [h * 0.36, 0, h * 0.36, h * 0.47, 0, h * 0.47], [-h * 0.2, 0], [h * 0.5, h * 0.465]], x, top + h * 0.065);
  };

  // Letterhead
  box(0, 0, 210, 36, INK); box(0, 36, 210, 1.6, BRAND);
  doc.setFillColor(...SUN); doc.roundedRect(L, 10, 16, 16, 3, 3, 'F'); text((i.company.trim()[0] ?? '').toUpperCase(), L + 8, 21, { size: 22, bold: true, align: 'center' });
  const co = fit(i.company, 104, 17, 12.5, true), two = co.lines.length > 1;
  co.lines.forEach((t, n) => text(t, L + 21, (two ? 14 : 17.5) + n * 5.2, { size: co.size, bold: true, color: WHITE })); text('Salary payslip', L + 21, two ? 25 : 24, { color: PALE });
  text(i.month, R, 17.5, { size: 14, bold: true, color: WHITE, align: 'right' }); text('Pay period', R, 24, { color: PALE, align: 'right' });
  let y = 45;
  if (i.status !== 'Paid') { // HR can open a payslip early; it must never pass for a final one.
    box(L, y, W, 9, [255, 236, 190]); text(i.status === 'Draft' ? 'DRAFT: amounts can still change. Not a valid payslip.' : 'APPROVED, NOT PAID YET. Not a valid payslip until it is paid.', L + 4, y + 5.8, { bold: true }); y += 15;
  }

  // Employee details
  const info: [string, string][] = [['Employee name', l.name], ['Employee ID', i.employeeId], ['Designation', l.title || '-'], ['Department', l.dept || '-'], ['Date of joining', i.joined || '-'], ['Email', i.email || '-'], ['Payment status', i.status === 'Approved' ? 'Approved, not paid' : i.status], ['Loss of pay days', String(l.lopDays)]];
  const half = W / 2, rh = 9;
  for (let c = 0; c < 2; c++) box(L + c * half, y, 34, rh * 4, SOFT);
  info.forEach(([k, v], n) => {
    const x = L + (n % 2) * half, yy = y + Math.floor(n / 2) * rh, val = fit(v, half - 40, 9.5, 8, true), more = val.lines.length > 1;
    text(k, x + 3.5, yy + 5.7, { size: 8.5, color: GREY }); val.lines.forEach((t, m) => text(t, x + 37, yy + (more ? 4 : 5.8) + m * 3.4, { size: val.size, bold: true }));
  });
  for (let n = 1; n < 4; n++) rule(L, y + n * rh, R, y + n * rh);
  rule(L + half, y, L + half, y + rh * 4); frame(L, y, W, rh * 4); y += rh * 4 + 8;

  // Net pay
  doc.setFillColor(...BRAND); doc.roundedRect(L, y, W, 32, 3, 3, 'F');
  text('Net pay', L + 7, y + 8.5, { size: 10, color: PALE }); const minus = l.net < 0 ? 4 : 0; if (minus) text('-', L + 7, y + 19, { size: 24, bold: true, color: WHITE });
  rupee(L + 7 + minus, y + 19.2, 6.1, WHITE); text(money(Math.abs(l.net)), L + 13 + minus, y + 19.2, { size: 24, bold: true, color: WHITE });
  const say = fit(inWords(l.net), 112, 9, 8); say.lines.forEach((t, n) => text(t, L + 7, y + 25.6 + n * 3.6, { size: say.size, color: WHITE }));
  rule(R - 60, y + 6, R - 60, y + 26, [150, 130, 250]);
  ([['Total earnings', rows.earned], ['Total deductions', rows.deducted]] as [string, number][]).forEach(([k, v], n) => { text(k, R - 54, y + 12.5 + n * 10, { color: PALE }); text(money(v), R - 6, y + 12.5 + n * 10, { size: 10, bold: true, color: WHITE, align: 'right' }); });
  y += 40;

  // Earnings and deductions
  const w = (W - 6) / 2, lines = Math.max(rows.earnings.length, rows.deductions.length), end = y + 9 + lines * 8;
  const table = (x: number, title: string, list: typeof rows.earnings, totalLabel: string) => {
    const month = x + w - 27, year = x + w - 3, sum = (k: 'value' | 'ytd') => money(list.reduce((n, r) => n + r[k], 0));
    box(x, y, w, 9, HEAD); text(title, x + 3, y + 5.9, { size: 10, bold: true }); text('This month', month, y + 5.9, { size: 8.5, bold: true, align: 'right' }); text('Year to date', year, y + 5.9, { size: 8.5, color: GREY, align: 'right' });
    list.forEach((r, n) => { const yy = y + 9 + n * 8; if (n) rule(x, yy, x + w, yy, [232, 229, 243]); text(r.label, x + 3, yy + 5.3); text(money(r.value), month, yy + 5.3, { align: 'right' }); text(money(r.ytd), year, yy + 5.3, { color: GREY, align: 'right' }); });
    box(x, end, w, 10, SOFT); rule(x, end, x + w, end); text(totalLabel, x + 3, end + 6.4, { bold: true }); text(sum('value'), month, end + 6.4, { bold: true, align: 'right' }); text(sum('ytd'), year, end + 6.4, { bold: true, color: GREY, align: 'right' });
    frame(x, y, w, end + 10 - y);
  };
  table(L, 'Earnings', rows.earnings, 'Total earnings'); table(L + w + 6, 'Deductions', rows.deductions, 'Total deductions');
  text('All amounts are in rupees. Year to date starts in April and includes this payslip.', L, end + 15.5, { size: 8, color: GREY }); y = end + 23;

  // Employer share and note
  box(L, y, W, 10, SOFT); frame(L, y, W, 10); text('Paid by your employer, on top of your salary', L + 3.5, y + 6.3, { bold: true });
  text(`Provident fund ${money(l.erPf)}${l.erEsi ? `     ESI ${money(l.erEsi)}` : ''}`, R - 3.5, y + 6.3, { align: 'right' }); y += 18;
  const note = [l.part && `${l.part}: paid for part of the month.`, l.adjNote].filter(Boolean).join(' ');
  if (note) { text('Note', L, y, { bold: true }); font(9); (doc.splitTextToSize(note, W) as string[]).slice(0, 4).forEach((t, n) => text(t, L, y + 5.2 + n * 4.5, { color: GREY })); }

  rule(L, 281, R, 281); text('This is a computer generated payslip and does not need a signature.', 105, 287, { size: 8, color: GREY, align: 'center' });
}

/** "Due tomorrow", "3 days late" and so on. Dates are yyyy-mm-dd. */
export function dueText(due: string, today: string) {
  if (!due) return 'No due date';
  const n = Math.round((Date.parse(due) - Date.parse(today)) / 864e5);
  return n < 0 ? `${-n} ${n === -1 ? 'day' : 'days'} late` : n === 0 ? 'Due today' : n === 1 ? 'Due tomorrow' : n <= 14 ? `Due in ${n} days` : 'Due ' + new Date(due + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

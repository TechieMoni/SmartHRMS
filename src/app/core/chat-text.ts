import { Person, splitMentions } from './mention.component';

export interface ChatPart { text: string; style: string; href?: string; }
const STYLE: Record<string, string> = { '*': 'font-bold', _: 'italic', '~': 'line-through' };
const MARKS = /(```[\s\S]+?```|https?:\/\/[^\s<>"]+|(?<![\p{L}\p{N}])(?:\*[^\s*](?:[^*\n]*[^\s*])?\*|_[^\s_](?:[^_\n]*[^\s_])?_|~[^\s~](?:[^~\n]*[^\s~])?~)(?![\p{L}\p{N}]))/u;

/** Splits a message into *bold*, _italic_, ~struck~, ```code```, links and @names. */
export function chatParts(text: string, people: Person[] = []): ChatPart[] {
  return text.split(MARKS).filter(Boolean).flatMap((t): ChatPart[] => {
    if (t.length > 6 && t.startsWith('```') && t.endsWith('```')) return [{ text: t.slice(3, -3), style: 'font-mono text-[13px]' }];
    if (/^https?:\/\//.test(t)) { const url = t.replace(/[.,;:!?)\]}'*_~]+$/, ''), rest = t.slice(url.length); return [{ text: url, style: 'underline chat-link', href: url }, ...(rest ? [{ text: rest, style: '' }] : [])]; }
    if (STYLE[t[0]] && t.length > 2 && t.endsWith(t[0]) && MARKS.test(t)) return [{ text: t.slice(1, -1), style: STYLE[t[0]] }];
    return splitMentions(t, people).map(p => ({ text: p.text, style: p.ids ? 'font-bold chat-link' : '' }));
  });
}
/** One to three emoji on their own are shown large. */
export const onlyEmoji = (text: string) => /^(?:\p{Extended_Pictographic}(?:\p{Emoji_Modifier}|\uFE0F|\u200D\p{Extended_Pictographic})*\s?){1,3}$/u.test(text.trim());

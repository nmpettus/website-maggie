import { z } from 'zod';

export const giveawayEntrySchema = z.object({
  email: z.string().trim().toLowerCase().max(254).email('Enter a valid email address.'),
  consent: z.literal(true, { errorMap: () => ({ message: 'Please confirm you have read the giveaway rules.' }) }),
});

export const giveawaySettingsSchema = z.object({
  prize_book_id: z.string().max(100),
  rules: z.string().max(5000),
  is_open: z.boolean(),
  round_number: z.number().int().positive(),
  entry_count: z.number().int().min(0).max(20),
}).superRefine((settings, context) => {
  if (settings.is_open && (!settings.prize_book_id || settings.rules.trim().length < 10 || settings.entry_count >= 20)) {
    context.addIssue({ code: z.ZodIssueCode.custom, message: 'Choose a prize and complete rules before opening a round with fewer than twenty entries.' });
  }
});

export type GiveawaySettings = z.infer<typeof giveawaySettingsSchema>;
export function giveawayIsOpen(settings: GiveawaySettings | null) {
  return !!settings?.is_open && !!settings.prize_book_id && settings.rules.trim().length >= 10 && settings.entry_count < 20;
}

export function giveawayWinner(entryNumber: number) { return [1, 10, 20].includes(entryNumber); }
export function canStartNextGiveaway(entryCount: number, currentPrize: string, nextPrize: string) {
  return entryCount === 20 && !!nextPrize && nextPrize !== currentPrize;
}

export type GiveawayEntryRow = { round_number: number; entry_number: number; email: string; created_at: string; prize_book_id: string; is_winner: boolean | null };
const csvCell = (value: string | number) => {
  const text = String(value);
  const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
};
export function giveawayEntriesCsv(rows: GiveawayEntryRow[], bookTitle: (id: string) => string) {
  const lines = [['Round', 'Signup number', 'Email', 'Signed up (UTC)', 'Prize book', 'Winner']];
  rows.forEach(row => lines.push([String(row.round_number), String(row.entry_number), row.email, row.created_at, bookTitle(row.prize_book_id), row.is_winner ? 'Yes' : 'No']));
  return lines.map(line => line.map(csvCell).join(',')).join('\r\n');
}

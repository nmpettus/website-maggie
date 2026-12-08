import { z } from 'zod';

export const giveawayEntrySchema = z.object({
  email: z.string().trim().toLowerCase().max(254).email('Enter a valid email address.'),
  consent: z.literal(true, { errorMap: () => ({ message: 'Please confirm you have read the giveaway rules.' }) }),
});

export const giveawaySettingsSchema = z.object({
  prize_book_id: z.string().max(100),
  rules: z.string().max(5000),
  closes_at: z.string().datetime({ offset: true }).nullable(),
  is_open: z.boolean(),
}).superRefine((settings, context) => {
  if (settings.is_open && (!settings.prize_book_id || settings.rules.trim().length < 10 || !settings.closes_at || Date.parse(settings.closes_at) <= Date.now())) {
    context.addIssue({ code: z.ZodIssueCode.custom, message: 'Choose a prize, future closing date, and complete rules before opening entries.' });
  }
});

export type GiveawaySettings = z.infer<typeof giveawaySettingsSchema>;
export function giveawayIsOpen(settings: GiveawaySettings | null, now = Date.now()) {
  return !!settings?.is_open && !!settings.prize_book_id && settings.rules.trim().length >= 10 && !!settings.closes_at && Date.parse(settings.closes_at) > now;
}
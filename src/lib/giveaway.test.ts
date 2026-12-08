import { describe, it, expect } from 'vitest';
import { giveawayEntrySchema, giveawayIsOpen, giveawaySettingsSchema } from './giveaway';

describe('giveaway entries', () => {
  it('accepts a valid email and rules agreement, normalizing the email', () => {
    expect(giveawayEntrySchema.parse({ email: ' Reader@Example.com ', consent: true }).email).toBe('reader@example.com');
  });
  it('rejects invalid email addresses', () => {
    expect(giveawayEntrySchema.safeParse({ email: 'not-an-email', consent: true }).success).toBe(false);
  });
  it('requires agreement to the entry rules', () => {
    expect(giveawayEntrySchema.safeParse({ email: 'reader@example.com', consent: false }).success).toBe(false);
  });
  it('keeps entries closed until the owner supplies giveaway details', () => {
    expect(giveawayIsOpen({ prize_book_id: '', rules: '', closes_at: null, is_open: false })).toBe(false);
    expect(giveawaySettingsSchema.safeParse({ prize_book_id: '', rules: '', closes_at: null, is_open: true }).success).toBe(false);
  });
  it('closes entries at the deadline even if the open switch remains on', () => {
    const settings = { prize_book_id: 'creation', rules: 'Owner supplied giveaway rules.', closes_at: '2027-01-01T00:00:00Z', is_open: true };
    expect(giveawayIsOpen(settings, Date.parse('2026-12-31T23:59:59Z'))).toBe(true);
    expect(giveawayIsOpen(settings, Date.parse('2027-01-01T00:00:00Z'))).toBe(false);
  });
});
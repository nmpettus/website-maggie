import { describe, it, expect } from 'vitest';
import { giveawayEntrySchema, giveawayIsOpen, giveawaySettingsSchema, giveawayWinner, canStartNextGiveaway } from './giveaway';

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
    expect(giveawayIsOpen({ prize_book_id: '', rules: '', is_open: false, round_number: 1, entry_count: 0 })).toBe(false);
    expect(giveawaySettingsSchema.safeParse({ prize_book_id: '', rules: '', is_open: true, round_number: 1, entry_count: 0 }).success).toBe(false);
  });
  it('closes after twenty signups, not a calendar deadline', () => {
    const settings = { prize_book_id: 'gods-love', rules: 'Owner supplied giveaway rules.', is_open: true, round_number: 1, entry_count: 19 };
    expect(giveawayIsOpen(settings)).toBe(true);
    expect(giveawayIsOpen({ ...settings, entry_count: 20 })).toBe(false);
  });
  it.each([1, 10, 20])('signup %i wins', number => {
    expect(giveawayWinner(number)).toBe(true);
  });
  it('other signup positions do not win', () => {
    expect(Array.from({ length: 20 }, (_, index) => index + 1).filter(giveawayWinner)).toEqual([1, 10, 20]);
  });
  it('requires a completed round and a different owner-selected book to restart', () => {
    expect(canStartNextGiveaway(19, 'gods-love', 'creation')).toBe(false);
    expect(canStartNextGiveaway(20, 'gods-love', 'gods-love')).toBe(false);
    expect(canStartNextGiveaway(20, 'gods-love', '')).toBe(false);
    expect(canStartNextGiveaway(20, 'gods-love', 'creation')).toBe(true);
    expect(giveawayIsOpen({ prize_book_id: 'creation', rules: 'Next round rules.', is_open: true, round_number: 2, entry_count: 0 })).toBe(true);
  });
});
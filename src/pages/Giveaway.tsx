import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Gift, BookOpen, CheckCircle2, ArrowRight } from 'lucide-react';
import PageFrame from '@/components/storybook/PageFrame';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { supabase } from '@/integrations/supabase/client';
import { booksData } from '@/data/bookReviews';
import { giveawayEntrySchema, giveawayIsOpen, GiveawaySettings } from '@/lib/giveaway';

export default function Giveaway() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [formError, setFormError] = useState('');
  const settings = useQuery({ queryKey: ['giveaway-settings'], queryFn: async () => {
    const { data, error } = await supabase.functions.invoke('book-giveaway', { body: { action: 'settings' } });
    if (error || data?.error) throw new Error('Giveaway details could not load. Please try again.');
    return data.settings as GiveawaySettings;
  }, refetchInterval: 60000 });
  const campaign = settings.data ?? null;
  const open = giveawayIsOpen(campaign);
  const prize = booksData.find(book => book.id === campaign?.prize_book_id);
  const enter = useMutation({ mutationFn: async () => {
    const parsed = giveawayEntrySchema.safeParse({ email, consent });
    if (!parsed.success) throw new Error(parsed.error.issues[0].message);
    const { data, error } = await supabase.functions.invoke('book-giveaway', { body: { action: 'enter', ...parsed.data, website, prize_book_id: campaign?.prize_book_id, rules: campaign?.rules, round_number: campaign?.round_number } });
    if (error) {
      const detail = await error.context?.json?.().catch(() => null);
      throw new Error(detail?.error || 'Your entry could not be saved. Please try again.');
    }
    if (!data?.success) throw new Error(data?.error || 'Your entry could not be saved.');
  }, onSuccess: () => settings.refetch() });

  return <PageFrame title="A little book. A big adventure." description="Enter Maggie’s book giveaway for the chance to bring a new story home.">
    <section className="container px-6 pb-20">
      <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
        <div className="rounded-3xl border border-primary/25 bg-primary/10 p-8 md:p-12 text-center flex flex-col items-center justify-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-secondary font-bold mb-6"><Gift className="h-5 w-5" /> Maggie’s book giveaway</span>
          {prize ? <><img src={prize.coverImage} alt={`${prize.title} book cover`} className="max-h-80 max-w-full object-contain rounded-lg shadow-xl" /><h2 className="text-2xl mt-6">{prize.title}</h2></> : <><BookOpen className="h-24 w-24 text-secondary mb-6" strokeWidth={1.3} /><h2 className="text-3xl">Win a Maggie book</h2><p className="text-lg mt-4 text-muted-foreground">A story to discover, enjoy, and share together.</p></>}
          <Link to="/books" className="inline-flex gap-2 items-center mt-8 text-secondary font-bold">Explore Maggie’s bookshelf <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="order-first lg:order-none rounded-3xl border border-border bg-card p-6 md:p-10 shadow-sm">
          <h2 className="text-3xl mb-4">Your next story could be a gift.</h2>
          {settings.isPending ? <p role="status">Loading giveaway details…</p> : settings.isError ? <div role="alert"><p>{settings.error.message}</p><Button variant="paper" onClick={() => settings.refetch()} className="mt-4">Try again</Button></div> : <>
            <p className="font-bold text-secondary mb-6" role="status">{open ? 'Entries are open! Enter your email below.' : (campaign?.entry_count ?? 0) >= 20 ? 'This round is full. A new book is coming next!' : 'The next giveaway is coming soon.'}</p>
            {!open && <p className="text-muted-foreground mb-6">{(campaign?.entry_count ?? 0) >= 20 ? 'Entries are paused while Norman selects the next prize. Each new round starts at signup one.' : 'Entries open soon. Winning books ship worldwide.'}</p>}
            {enter.isSuccess ? <div role="status" className="rounded-xl bg-secondary/10 p-6 mb-8"><CheckCircle2 className="h-9 w-9 text-secondary mb-3" /><h3 className="text-2xl mb-2">Your entry is saved!</h3><p>Thank you for joining Maggie’s book giveaway. Your email lets Norman contact you about the giveaway.</p></div> : <form className="rounded-2xl border-2 border-secondary bg-secondary/10 p-5 md:p-6 mb-8" onSubmit={event => { event.preventDefault(); setFormError(''); const result = giveawayEntrySchema.safeParse({ email, consent }); if (!result.success) { setFormError(result.error.issues[0].message); return; } enter.mutate(); }}>
              <label htmlFor="giveaway-email" className="block font-bold text-xl mb-2">Your email address</label>
              <Input id="giveaway-email" type="email" autoComplete="email" maxLength={254} required value={email} onChange={event => setEmail(event.target.value)} placeholder="you@example.com" disabled={!open || enter.isPending} className="h-14 border-2 border-foreground/60 bg-background text-lg md:text-lg placeholder:text-muted-foreground" aria-describedby="giveaway-privacy giveaway-error" />
              <div hidden aria-hidden="true"><label htmlFor="giveaway-website">Leave this blank</label><input id="giveaway-website" tabIndex={-1} autoComplete="off" value={website} onChange={event => setWebsite(event.target.value)} /></div>
              <label className="flex items-start gap-3 my-5 leading-relaxed"><input type="checkbox" checked={consent} onChange={event => setConsent(event.target.checked)} disabled={!open || enter.isPending} className="mt-1 h-5 w-5 accent-[hsl(var(--secondary))] shrink-0" /><span>I have read the giveaway rules below and confirm I am eligible to enter.</span></label>
              <p id="giveaway-error" role="alert" className="text-destructive mb-4">{formError || (enter.isError ? enter.error.message : '')}</p>
              <Button type="submit" variant="storybook" size="lg" className="w-full" disabled={!open || enter.isPending}><Gift className="h-5 w-5" />{enter.isPending ? 'Saving your entry…' : 'Enter to win'}</Button>
              <p id="giveaway-privacy" className="text-sm text-muted-foreground mt-5 leading-relaxed">Your email is used for this giveaway, not automatically added to the newsletter. Please don’t enter a child’s email. <Link to="/privacy-policy" className="underline text-secondary">Privacy policy</Link></p>
            </form>}
            <div className="rounded-xl border border-primary/25 bg-primary/10 p-5 mb-6">
              <h3 className="text-xl mb-2">Be signup 1, 10, or 20 to win!</h3>
              <p className="leading-relaxed">The first, tenth, and twentieth unique email signups each win this book. Entries close after twenty signups, then Norman chooses a different book for the next round.</p>
              <p className="font-bold mt-4">Round {campaign?.round_number ?? 1}: {campaign?.entry_count ?? 0} of 20 signups</p>
              <progress value={campaign?.entry_count ?? 0} max={20} aria-label="Giveaway signup progress" className="w-full mt-3 accent-[hsl(var(--secondary))]" />
            </div>
            {campaign?.rules && <div className="bg-muted/50 rounded-xl p-5 mb-6"><h3 className="text-xl mb-3">Giveaway rules</h3><p className="whitespace-pre-wrap text-foreground leading-relaxed">{campaign.rules}</p></div>}
          </>}
          <Link to="/admin/giveaway" className="inline-block mt-6 text-sm text-muted-foreground underline">Giveaway owner sign-in</Link>
        </div>
      </div>
    </section>
  </PageFrame>;
}
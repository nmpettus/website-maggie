import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import PageFrame from '@/components/storybook/PageFrame';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { booksData } from '@/data/bookReviews';
import { GiveawaySettings, giveawaySettingsSchema } from '@/lib/giveaway';

function SettingsEditor({ initial }: { initial: GiveawaySettings }) {
  const client = useQueryClient();
  const [prize, setPrize] = useState(initial.prize_book_id);
  const [rules, setRules] = useState(initial.rules);
  const [isOpen, setIsOpen] = useState(initial.is_open);
  const localDate = initial.closes_at ? new Date(Date.parse(initial.closes_at) - new Date(initial.closes_at).getTimezoneOffset() * 60000).toISOString().slice(0, 16) : '';
  const [closes, setCloses] = useState(localDate);
  const save = useMutation({ mutationFn: async () => {
    const settings = giveawaySettingsSchema.parse({ prize_book_id: prize, rules, is_open: isOpen, closes_at: closes ? new Date(closes).toISOString() : null });
    if (isOpen && !booksData.some(book => book.id === prize)) throw new Error('Choose a book from the list.');
    const { error } = await supabase.from('giveaway_settings').update(settings).eq('id', 1).select('id').single();
    if (error) throw new Error('Settings could not be saved. Check your admin access and giveaway details.');
  }, onSuccess: () => { client.invalidateQueries({ queryKey: ['giveaway-settings'] }); } });
  return <form className="space-y-5 rounded-2xl border bg-card p-6" onSubmit={event => { event.preventDefault(); save.mutate(); }}>
    <h2 className="text-2xl">Giveaway settings</h2>
    <p className="text-muted-foreground">Fill in the complete prize, eligibility, shipping limits, and winner-selection rules before opening entries. Dates use your local time. This page manages one giveaway; closing and reopening does not clear its entries.</p>
    <label className="block font-semibold">Prize book<select value={prize} onChange={event => setPrize(event.target.value)} className="block mt-2 w-full rounded-md border border-input bg-background p-3 text-foreground"><option value="">Choose a Maggie book</option>{booksData.map(book => <option key={book.id} value={book.id}>{book.title}</option>)}</select></label>
    <label className="block font-semibold">Closing date and time<Input type="datetime-local" value={closes} onChange={event => setCloses(event.target.value)} className="mt-2" /></label>
    <label className="block font-semibold">Giveaway rules<Textarea value={rules} onChange={event => setRules(event.target.value)} maxLength={5000} rows={8} className="mt-2" /></label>
    <label className="flex items-center gap-3"><input type="checkbox" checked={isOpen} onChange={event => setIsOpen(event.target.checked)} className="h-5 w-5" /> Open giveaway entries</label>
    {save.isError && <p role="alert" className="text-destructive">{'issues' in save.error ? 'Choose a prize, future closing date, and complete rules before opening entries.' : save.error.message}</p>}
    {save.isSuccess && <p role="status" className="text-secondary font-bold">Giveaway settings saved.</p>}
    <Button type="submit" disabled={save.isPending} variant="storybook">{save.isPending ? 'Saving…' : 'Save giveaway settings'}</Button>
  </form>;
}

export default function AdminGiveaway() {
  const { user, loading } = useAuth();
  const access = useQuery({ queryKey: ['giveaway-admin', user?.id], enabled: !!user, queryFn: async () => {
    const { data, error } = await supabase.rpc('has_role', { _user_id: user!.id, _role: 'admin' });
    if (error) throw new Error('Admin access could not be checked.');
    return data;
  } });
  const settings = useQuery({ queryKey: ['admin-giveaway-settings', user?.id], enabled: access.data === true, queryFn: async () => {
    const { data, error } = await supabase.from('giveaway_settings').select('*').eq('id', 1).single();
    if (error) throw new Error('Giveaway settings could not load.');
    return data;
  } });
  const entries = useQuery({ queryKey: ['giveaway-entries', user?.id], enabled: access.data === true, queryFn: async () => {
    const { data, error } = await supabase.from('giveaway_entries').select('id,email,created_at,prize_book_id').order('created_at', { ascending: false });
    if (error) throw new Error('Entries could not load.');
    return data;
  } });
  return <PageFrame title="Manage the book giveaway" description="Set up your giveaway and see reader entries in one private place."><section className="container px-6 pb-16 max-w-5xl">
    {loading || (user && access.isPending) ? <p role="status">Checking admin access…</p> : !user ? <><p className="mb-4">Sign in with your admin account to manage the giveaway.</p><Button asChild variant="storybook"><Link to="/auth">Sign in</Link></Button></> : access.isError ? <p role="alert">{access.error.message}</p> : !access.data ? <p>Only the site admin can view giveaway entries.</p> : <>
      <Link to="/giveaway" className="text-secondary underline inline-block mb-6">View the giveaway page</Link>
      {settings.isPending ? <p role="status">Loading settings…</p> : settings.isError ? <p role="alert">{settings.error.message}</p> : <SettingsEditor initial={settings.data} />}
      <div className="mt-10 rounded-2xl border bg-card p-6"><div className="flex items-center justify-between gap-4 mb-4"><h2 className="text-2xl">Giveaway entries</h2><Button variant="paper" onClick={() => entries.refetch()}>Refresh entries</Button></div>
        <p className="text-muted-foreground mb-4">Entries are stored privately in Lovable Cloud. This giveaway does not send automatic notification emails or add entrants to the newsletter.</p>
        {entries.isPending ? <p role="status">Loading entries…</p> : entries.isError ? <p role="alert">{entries.error.message}</p> : <><p className="font-bold mb-4">{entries.data.length} {entries.data.length === 1 ? 'entry' : 'entries'}</p>{entries.data.length === 0 ? <p>No entries yet.</p> : <ul className="divide-y divide-border">{entries.data.map(entry => <li key={entry.id} className="py-4"><p className="font-semibold break-all">{entry.email}</p><p className="text-sm text-muted-foreground">{booksData.find(book => book.id === entry.prize_book_id)?.title ?? entry.prize_book_id} · {new Date(entry.created_at).toLocaleString()}</p></li>)}</ul>}</>}
      </div>
    </>}
  </section></PageFrame>;
}
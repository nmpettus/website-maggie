import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, ChevronDown, User, LogOut, PawPrint, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from './ui/sheet';
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { useAuth } from '@/hooks/useAuth';
import { useIsAdmin } from '@/hooks/useIsAdmin';
import { useSubscription } from '@/hooks/useSubscription';
const main=[['Books','/books'],['Games','/games'],['Free Downloads','/free-downloads'],['Characters','/characters']];
const more=[['Free Stories','/online-library'],['Videos','/videos'],['Parents & Teachers','/parents-teachers'],['About Norman & Maggie','/about'],['Ask Maggie','/ask-maggie'],['Write to Maggie & Contact','/contact']];
export default function Navigation(){
 const {user,loading,signOut}=useAuth();const {isAdmin}=useIsAdmin();const {isActive,loading:subLoading}=useSubscription();const navigate=useNavigate();const location=useLocation();
 const [club,setClub]=useState(false);const [confirmed,setConfirmed]=useState(false);
 const showClub=()=>{setConfirmed(false);setClub(true);};
 const logout=async()=>{await signOut();navigate('/');};
 const checking=loading||subLoading;
 return <nav className="fixed top-0 inset-x-0 z-40 bg-background/95 backdrop-blur-md border-b border-border/70" aria-label="Main navigation">
  <div className="container px-5 py-4 flex items-center justify-between gap-4">
   <Link to="/" className="flex items-center gap-2 shrink-0"><PawPrint className="h-7 w-7 text-primary" /><span className="font-display text-xl font-bold">Books by Maggie<span className="block text-[10px] font-body font-bold uppercase text-secondary mt-0.5">Little stories. Big love.</span></span></Link>
   <div className="hidden lg:flex items-center gap-1">{main.map(([label,to])=><Button variant="ghost" asChild key={to} className={location.pathname===to?'text-secondary bg-sky/30':'text-foreground'}><Link to={to}>{label}</Link></Button>)}
    <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost">More<ChevronDown /></Button></DropdownMenuTrigger><DropdownMenuContent>{more.map(([label,to])=><DropdownMenuItem key={to} asChild><Link to={to}>{label}</Link></DropdownMenuItem>)}</DropdownMenuContent></DropdownMenu>
   </div>
   <div className="hidden lg:flex items-center gap-2"><Button variant="storybook" onClick={showClub}>Maggie's Clubhouse</Button>{user?<DropdownMenu><DropdownMenuTrigger asChild><Button size="icon" variant="ghost" aria-label="Account"><User /></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem asChild><Link to="/members">My Library</Link></DropdownMenuItem>{isAdmin&&<DropdownMenuItem asChild><Link to="/admin/books">Admin</Link></DropdownMenuItem>}<DropdownMenuSeparator/><DropdownMenuItem onClick={logout}><LogOut className="h-4 w-4 mr-2"/>Sign Out</DropdownMenuItem></DropdownMenuContent></DropdownMenu>:<Button variant="ghost" asChild><Link to="/auth">Sign In</Link></Button>}</div>
   <div className="lg:hidden"><Sheet><SheetTrigger asChild><Button variant="ghost" size="icon" aria-label="Open menu"><Menu /></Button></SheetTrigger><SheetContent className="overflow-y-auto"><div className="font-display text-2xl mb-6">Maggie's world</div><div className="flex flex-col gap-1">{[...main,...more].map(([label,to])=><SheetClose asChild key={to}><Button variant="ghost" className="justify-start" asChild><Link to={to}>{label}</Link></Button></SheetClose>)}<SheetClose asChild><Button variant="storybook" onClick={showClub}>Maggie's Clubhouse</Button></SheetClose>{user?<><SheetClose asChild><Button asChild variant="ghost"><Link to="/members">My Library</Link></Button></SheetClose>{isAdmin&&<SheetClose asChild><Button asChild variant="ghost"><Link to="/admin/books">Admin</Link></Button></SheetClose>}<SheetClose asChild><Button variant="ghost" onClick={logout}>Sign Out</Button></SheetClose></>:<SheetClose asChild><Button asChild variant="ghost"><Link to="/auth">Sign In</Link></Button></SheetClose>}</div></SheetContent></Sheet></div>
  </div>
  <Dialog open={club} onOpenChange={setClub}><DialogContent><DialogTitle>Maggie's Clubhouse</DialogTitle><DialogDescription>{checking?'Checking your account…':!user?'Please sign in first so we can find your Clubhouse.':!confirmed?`Continue with ${user.email}, or sign in with another account.`:isActive?'Your stories are waiting in the library.':'Monthly Stories, Coloring & Games for Curious Kids'}</DialogDescription><DialogFooter>{checking?<Button disabled><Loader2 className="animate-spin"/>Please wait</Button>:!user?<Button onClick={()=>{setClub(false);navigate('/auth');}}>Sign In</Button>:!confirmed?<><Button variant="outline" onClick={()=>{setClub(false);navigate('/auth');}}>Use another account</Button><Button onClick={()=>setConfirmed(true)}>Continue</Button></>:<Button onClick={()=>{setClub(false);navigate(isActive?'/members':'/join');}}>{isActive?'Go to Library':"Join Maggie's Clubhouse"}</Button>}</DialogFooter></DialogContent></Dialog>
 </nav>;
}

import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Menu, BookOpen, Loader2, User as UserIcon, LogOut } from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useIsAdmin } from "@/hooks/useIsAdmin";
import { useAuth } from "@/hooks/useAuth";
import { useSubscription } from "@/hooks/useSubscription";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const NAV_LINKS = [
  { id: 'books', label: 'Books', isRoute: false },
  { id: 'games', label: 'Free Games', isRoute: false },
  { id: 'online-library', label: 'Read Free', isRoute: true, route: '/online-library' },
  { id: 'activities', label: 'Coloring Pages', isRoute: false },
  { id: 'videos', label: 'Videos', isRoute: true, route: '/videos' },
  { id: 'about', label: 'About', isRoute: true, route: '/about' },
  { id: 'reading-club', label: "Maggie's Clubhouse", isRoute: true, route: '/join' },
];


const Navigation = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAdmin } = useIsAdmin();
  const { user, loading: authLoading, signOut } = useAuth();
  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };
  const { isActive, loading: subLoading } = useSubscription();
  const [showReadingClubModal, setShowReadingClubModal] = useState(false);
  const [signInConfirmed, setSignInConfirmed] = useState(false);

  const handleReadingClubClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setSignInConfirmed(false);
    setShowReadingClubModal(true);
  };

  const handleSignIn = () => {
    setShowReadingClubModal(false);
    navigate("/auth");
  };

  const handleGoToLibrary = () => {
    setShowReadingClubModal(false);
    navigate("/members");
  };

  const handleStartTrial = () => {
    setShowReadingClubModal(false);
    navigate("/join");
  };

  const isChecking = authLoading || subLoading;

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, link: typeof NAV_LINKS[0]) => {
    if (link.isRoute) {
      return;
    }
    
    e.preventDefault();
    
    if (location.pathname !== '/') {
      navigate(`/#${link.id}`);
      return;
    }
    
    const section = document.getElementById(link.id);
    if (section) {
      const navbarHeight = 80;
      const sectionTop = section.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
      
      window.scrollTo({
        top: sectionTop,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    if (location.pathname === '/') {
      if (location.hash) {
        setTimeout(() => {
          const section = document.getElementById(location.hash.replace('#', ''));
          if (section) {
            const navbarHeight = 80;
            const sectionTop = section.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
            window.scrollTo({ top: sectionTop, behavior: 'auto' });
          }
        }, 100);
      } else {
        window.scrollTo({
          top: 0,
          behavior: 'auto'
        });
      }
      setActiveSection('home');
      setIsInitialLoad(false);
    } else {
      setIsInitialLoad(false);
    }
  }, []);

  useEffect(() => {
    if (location.pathname === '/' && location.hash && !isInitialLoad) {
      const sectionId = location.hash.replace('#', '');
      setTimeout(() => {
        const section = document.getElementById(sectionId);
        if (section) {
          const navbarHeight = 80;
          const sectionTop = section.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
          window.scrollTo({
            top: sectionTop,
            behavior: 'smooth'
          });
        }
      }, 100);
    }
  }, [location, isInitialLoad]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      if (location.pathname !== '/' || isInitialLoad) {
        setActiveSection('');
        return;
      }

      const sections = NAV_LINKS.filter(link => !link.isRoute).map(link => document.getElementById(link.id));
      const navbarHeight = 80;
      let currentSection = '';

      for (const section of sections) {
        if (section) {
          const sectionTop = section.getBoundingClientRect().top;
          if (sectionTop < navbarHeight + 40) {
            currentSection = section.id;
          }
        }
      }
      
      if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
        currentSection = 'contact';
      }

      if (activeSection !== currentSection && currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection, location.pathname, isInitialLoad]);

  const isActiveLink = (link: typeof NAV_LINKS[0]) => {
    if (link.isRoute && link.route) {
      return location.pathname === link.route;
    }
    return activeSection === link.id && location.pathname === '/';
  };

  return (
    <nav className={cn(
      "fixed top-10 left-0 right-0 z-40 transition-all duration-300",
      isScrolled 
        ? "bg-background/95 backdrop-blur-md shadow-sm border-b border-border" 
        : "bg-transparent"
    )}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center gap-8">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group flex-shrink-0">
            <img 
              src="/lovable-uploads/MaggieNewNBP.png" 
              alt="Maggie the dog logo" 
              className="h-10 w-10 rounded-full object-cover ring-2 ring-border group-hover:ring-primary/50 transition-all duration-300" 
            />
            <span className="text-lg font-display font-semibold text-foreground tracking-tight whitespace-nowrap">
              Books By Maggie
            </span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-0.5">
            {NAV_LINKS.map(link => (
              (link as any).isExternal ? (
                <a 
                  key={link.id}
                  href={link.route}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2 py-1.5 text-xs font-medium transition-colors duration-200 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
                >
                  {link.label}
                </a>
              ) : link.id === 'reading-club' ? (
                <button
                  key={link.id}
                  onClick={handleReadingClubClick}
                  className={cn(
                    "px-2 py-1.5 text-xs font-medium transition-colors duration-200 rounded-lg",
                    isActiveLink(link)
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  {link.label}
                </button>
              ) : link.isRoute && link.route ? (
                <Link 
                  key={link.id}
                  to={link.route}
                  className={cn(
                    "px-2 py-1.5 text-xs font-medium transition-colors duration-200 rounded-lg",
                    isActiveLink(link)
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  {link.label}
                </Link>
              ) : (
                <a 
                  key={link.id}
                  href={`#/#${link.id}`} 
                  onClick={(e) => handleNavClick(e, link)} 
                  className={cn(
                    "px-2 py-1.5 text-xs font-medium transition-colors duration-200 rounded-lg",
                    isActiveLink(link)
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  {link.label}
                </a>
              )
            ))}
            
            {isAdmin && (
              <Link 
                to="/admin/books"
                className={cn(
                  "px-2 py-1.5 text-xs font-medium transition-colors duration-200 rounded-lg",
                  location.pathname === '/admin/books'
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                Admin
              </Link>
            )}

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="px-2 py-1.5 text-xs font-medium rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted flex items-center gap-1">
                    <UserIcon className="w-3.5 h-3.5" /> Account
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel className="font-normal text-xs">Signed in as<br /><span className="font-semibold">{user.email}</span></DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate("/members")}>My Library</DropdownMenuItem>
                  <DropdownMenuItem onClick={handleSignOut}><LogOut className="w-4 h-4 mr-2" />Sign Out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link to="/auth" className="px-2 py-1.5 text-xs font-medium rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted">Sign In</Link>
            )}

            {/* Shop Books CTA */}
            <Button 
              className="ml-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-4 py-1.5 text-xs rounded-lg transition-colors duration-200"
              onClick={() => {
                const booksSection = document.getElementById('books');
                if (booksSection) {
                  booksSection.scrollIntoView({ behavior: 'smooth' });
                } else {
                  navigate('/#books');
                }
              }}
            >
              <BookOpen className="w-3.5 h-3.5 mr-1.5" />
              Shop Books
            </Button>
          </div>
          
          {/* Mobile Menu */}
          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open menu" className="text-foreground hover:bg-muted">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[350px] p-0 bg-background border-l border-border">
                <div className="flex flex-col h-full">
                  {/* Mobile Header */}
                  <div className="p-6 border-b border-border">
                    <Link to="/" className="flex items-center space-x-3">
                      <img 
                        src="/lovable-uploads/MaggieNewNBP.png" 
                        alt="Maggie the dog logo" 
                        className="h-10 w-10 rounded-full object-cover ring-2 ring-border" 
                      />
                      <div className="flex flex-col">
                        <span className="text-lg font-display font-semibold text-foreground">
                          Books By Maggie
                        </span>
                        <span className="text-xs text-muted-foreground">
                          Faith-Based Stories
                        </span>
                      </div>
                    </Link>
                  </div>
                  
                  {/* Mobile Navigation Links */}
                  <nav className="flex flex-col p-4 space-y-1 flex-1">
                    {NAV_LINKS.map(link => (
                      <SheetClose asChild key={link.id}>
                        {(link as any).isExternal ? (
                          <a 
                            href={link.route}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-base py-3 px-4 rounded-lg transition-colors duration-200 font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                          >
                            {link.label}
                          </a>
                        ) : link.id === 'reading-club' ? (
                          <button
                            onClick={handleReadingClubClick}
                            className={cn(
                              "block text-left text-base py-3 px-4 rounded-lg transition-colors duration-200 font-medium",
                              isActiveLink(link)
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )}
                          >
                            {link.label}
                          </button>
                        ) : link.isRoute && link.route ? (
                          <Link 
                            to={link.route}
                            className={cn(
                              "block text-base py-3 px-4 rounded-lg transition-colors duration-200 font-medium",
                              isActiveLink(link)
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )}
                          >
                            {link.label}
                          </Link>
                        ) : (
                          <a 
                            href={`#/#${link.id}`} 
                            onClick={(e) => handleNavClick(e, link)}
                            className={cn(
                              "block text-base py-3 px-4 rounded-lg transition-colors duration-200 font-medium",
                              isActiveLink(link)
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )}
                          >
                            {link.label}
                          </a>
                        )}
                      </SheetClose>
                    ))}
                    
                    {isAdmin && (
                      <SheetClose asChild>
                        <Link 
                          to="/admin/books"
                          className={cn(
                            "block text-base py-3 px-4 rounded-lg transition-colors duration-200 font-medium",
                            location.pathname === '/admin/books'
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          )}
                        >
                          Admin
                        </Link>
                      </SheetClose>
                    )}
                    {user ? (
                      <>
                        <p className="px-4 pt-3 text-xs text-muted-foreground">Signed in as <span className="font-semibold text-foreground">{user.email}</span></p>
                        <SheetClose asChild>
                          <button onClick={handleSignOut} className="block text-left text-base py-3 px-4 rounded-lg font-medium text-muted-foreground hover:bg-muted hover:text-foreground">Sign Out</button>
                        </SheetClose>
                      </>
                    ) : (
                      <SheetClose asChild>
                        <Link to="/auth" className="block text-base py-3 px-4 rounded-lg font-medium text-muted-foreground hover:bg-muted hover:text-foreground">Sign In</Link>
                      </SheetClose>
                    )}
                  </nav>
                  
                  {/* Mobile Footer CTA */}
                  <div className="p-4 border-t border-border">
                    <SheetClose asChild>
                      <Button 
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 rounded-lg"
                        onClick={() => {
                          const booksSection = document.getElementById('books');
                          if (booksSection) {
                            booksSection.scrollIntoView({ behavior: 'smooth' });
                          } else {
                            navigate('/#books');
                          }
                        }}
                      >
                        <BookOpen className="w-4 h-4 mr-2" />
                        Shop Books
                      </Button>
                    </SheetClose>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Maggie's Clubhouse subscription check modal */}
      <Dialog open={showReadingClubModal} onOpenChange={setShowReadingClubModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Maggie's Clubhouse</DialogTitle>
            <DialogDescription>
              Let's check your account so we can get you to the right place.
            </DialogDescription>
          </DialogHeader>

          <div className="py-4">
            {isChecking ? (
              <div className="flex items-center gap-3 text-muted-foreground">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Checking your account...</span>
              </div>
            ) : !user ? (
              <p className="text-foreground font-medium">
                Please sign in first. Once you're signed in we'll check whether you already have a Maggie's Clubhouse subscription.
              </p>
            ) : !signInConfirmed ? (
              <p className="text-foreground font-medium">
                You're signed in as {user.email}. Continue with this account, or sign in with a different one.
              </p>
            ) : isActive ? (
              <p className="text-foreground font-medium">
                You already have an active subscription. Enjoy the library!
              </p>
            ) : (
              <p className="text-foreground font-medium">
                You don't have an active subscription yet. Join Maggie's Clubhouse today.
              </p>
            )}
          </div>

          <DialogFooter>
            {isChecking ? (
              <Button disabled>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Please wait
              </Button>
            ) : !user ? (
              <Button onClick={handleSignIn}>Sign In</Button>
            ) : !signInConfirmed ? (
              <>
                <Button variant="outline" onClick={handleSignIn}>Use another account</Button>
                <Button onClick={() => setSignInConfirmed(true)}>Continue</Button>
              </>
            ) : isActive ? (
              <Button onClick={handleGoToLibrary}>Go to Library</Button>
            ) : (
              <Button onClick={handleStartTrial}>Join Maggie's Clubhouse</Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </nav>
  );
};

export default Navigation;

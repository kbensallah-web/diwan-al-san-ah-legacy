import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Search,
  ShoppingBag,
  Globe,
  ChevronDown,
  LayoutDashboard,
  Heart,
  ShieldCheck,
  LogOut,
  User,
  Settings,
  BookOpen,
  QrCode,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import logoImage from "@/assets/logo.png";
import { useAuth } from "@/hooks/useAuth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isLoggedIn, user, logout } = useAuth();
  const [showSignOutModal, setShowSignOutModal] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();

  const navLinks = [
    { href: "/", label: "الرئيسية" },
    { href: "/explore", label: "استكشف الحرف" },
    { href: "/marketplace", label: "سوق الحرفيين" },
    { href: "/verify", label: "التحقق من الأصالة" },
    { href: "/researchers", label: "للباحثين" },
  ];

  const languages = [
    { code: "ar", label: "العربية" },
    { code: "fr", label: "Français" },
    { code: "en", label: "English" },
  ];

  const currentLang = languages[0];

  const isActive = (href: string) => location.pathname === href;

  const handleSignOut = () => {
    setShowSignOutModal(false);
    logout();
    toast({
      title: "تم تسجيل الخروج 👋",
      description: "نراك قريباً!",
    });
    setTimeout(() => navigate("/"), 800);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="container mx-auto">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-[3.25rem] h-[3.25rem] rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 overflow-hidden">
                <img src={logoImage} alt="ديوان الصنعة logo" className="w-full h-full object-contain" />
              </div>
              <div className="hidden lg:block">
                <h1 className="font-display text-xl font-bold text-foreground">ديوان الصنعة</h1>
                <p className="text-xs text-muted-foreground">حفظ التراث الجزائري</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    isActive(link.href)
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Language Switcher */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="hidden md:flex gap-2 text-muted-foreground hover:text-foreground">
                    <Globe className="w-4 h-4" />
                    <span>{currentLang.label}</span>
                    <ChevronDown className="w-3 h-3 opacity-50" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {languages.map((lang) => (
                    <DropdownMenuItem key={lang.code} className="cursor-pointer">
                      {lang.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hidden sm:flex">
                <Search className="w-5 h-5" />
              </Button>

              <Link to="/verify">
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                  <QrCode className="w-5 h-5" />
                </Button>
              </Link>

              <Link to="/cart">
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground relative">
                  <ShoppingBag className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                    1
                  </span>
                </Button>
              </Link>

              {isLoggedIn ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="flex items-center gap-2 pr-1 h-10 rounded-full hover:bg-muted">
                      <div className="w-8 h-8 rounded-full bg-[#8B6F47]/10 border-2 border-[#8B6F47]/20 flex items-center justify-center text-[#8B6F47] font-bold text-xs">
                        S
                      </div>
                      <ChevronDown className="w-3 h-3 text-muted-foreground hidden sm:block" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    {/* User info header */}
                    <div className="px-3 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#8B6F47]/10 border-2 border-[#8B6F47]/20 flex items-center justify-center text-[#8B6F47] font-bold text-sm">
                          {user?.name?.[0].toUpperCase() || "U"}
                        </div>
                        <div>
                          <p className="font-bold text-sm">{user?.name || "مستخدم"}</p>
                          <p className="text-[10px] text-muted-foreground">{user?.email || "user@example.com"}</p>
                        </div>
                      </div>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link to={`/dashboard/${user?.role || 'customer'}`} className="flex items-center gap-2 cursor-pointer w-full">
                        <LayoutDashboard className="w-4 h-4" />
                        <span>لوحة التحكم</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to={`/dashboard/${user?.role || 'customer'}`} className="flex items-center gap-2 cursor-pointer w-full">
                        <User className="w-4 h-4" />
                        <span>الملف الشخصي</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to={`/dashboard/${user?.role || 'customer'}`} className="flex items-center gap-2 cursor-pointer w-full">
                        <Heart className="w-4 h-4" />
                        <span>المفضلة</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to={`/dashboard/${user?.role || 'customer'}`} className="flex items-center gap-2 cursor-pointer w-full">
                        <Settings className="w-4 h-4" />
                        <span>الإعدادات</span>
                      </Link>
                    </DropdownMenuItem>
                    {user?.role === 'admin' && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuLabel className="text-[10px] uppercase text-muted-foreground opacity-50">الإدارة</DropdownMenuLabel>
                        <DropdownMenuItem asChild>
                          <Link to="/dashboard/admin" className="flex items-center gap-2 cursor-pointer w-full text-xs text-primary">
                            <ShieldCheck className="w-4 h-4" />
                            <span>لوحة المدير</span>
                          </Link>
                        </DropdownMenuItem>
                      </>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      className="text-[#EF4444] gap-2 cursor-pointer focus:text-[#EF4444]"
                      onClick={() => setShowSignOutModal(true)}
                    >
                      <LogOut className="w-4 h-4" />
                      <span>تسجيل الخروج</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="flex gap-2">
                  <Link to="/login">
                    <Button size="sm" className="font-bold px-6 bg-[#8B6F47] hover:bg-[#6D5A38] text-white">دخول</Button>
                  </Link>
                </div>
              )}

              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden text-muted-foreground"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="lg:hidden py-4 border-t border-border animate-fade-in flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    "px-4 py-3 rounded-lg text-sm font-medium transition-all",
                    isActive(link.href)
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="shrink-0 bg-border h-[1px] w-full my-2" />
              <div className="px-4 py-2 flex items-center justify-between">
                <span className="text-xs text-muted-foreground font-bold">اللغة</span>
                <div className="flex gap-2">
                  <button className="text-[10px] font-bold border rounded px-2 py-1 bg-primary text-white">AR</button>
                  <button className="text-[10px] font-bold border rounded px-2 py-1 hover:bg-muted">FR</button>
                  <button className="text-[10px] font-bold border rounded px-2 py-1 hover:bg-muted">EN</button>
                </div>
              </div>
              {!isLoggedIn && (
                <Link to="/login" className="px-4" onClick={() => setIsMenuOpen(false)}>
                  <Button className="w-full bg-[#8B6F47] hover:bg-[#6D5A38] text-white font-bold">دخول / إنشاء حساب</Button>
                </Link>
              )}
            </nav>
          )}
        </div>
      </header>

      {/* Sign Out Confirmation Modal */}
      <Dialog open={showSignOutModal} onOpenChange={setShowSignOutModal}>
        <DialogContent className="max-w-[360px] rounded-xl p-6 text-center">
          <DialogHeader>
            <div className="w-16 h-16 rounded-full bg-[#FEE2E2] flex items-center justify-center mx-auto mb-4">
              <LogOut className="w-7 h-7 text-[#EF4444]" />
            </div>
            <DialogTitle className="text-xl font-bold text-[#1F2937]">تسجيل الخروج؟</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-[#6B7280] mb-6">
            هل أنت متأكد من رغبتك في تسجيل الخروج؟
          </p>
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={() => setShowSignOutModal(false)}>
              إلغاء
            </Button>
            <Button
              className="flex-1 bg-[#EF4444] hover:bg-[#DC2626] text-white"
              onClick={handleSignOut}
            >
              <LogOut className="w-4 h-4 me-2" />
              خروج
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Header;

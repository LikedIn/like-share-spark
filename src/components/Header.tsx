import { type FC } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { APP_LOGIN_URL } from "@/lib/links";
import { 
  ChevronDown, 
  Star, 
  Sparkles, 
  Shield,
  BookOpen,
  HelpCircle,
  Activity,
  Building2,
  Briefcase,
  MessageCircle,
  Menu,
} from "lucide-react";

const MOBILE_NAV_SECTIONS = [
  {
    label: "Services",
    links: [
      { to: "/features", label: "LinkedIn Likes", icon: Sparkles },
      { to: "/security", label: "Safe & Secure", icon: Shield },
      { to: "/testimonials", label: "Success Stories", icon: Star },
    ],
  },
  {
    label: "Resources",
    links: [
      { to: "/blog", label: "LinkedIn Growth Tips", icon: BookOpen },
      { to: "/help", label: "Help Center", icon: HelpCircle },
      { to: "/status", label: "Service Status", icon: Activity },
    ],
  },
  {
    label: "Company",
    links: [
      { to: "/about", label: "About", icon: Building2 },
      { to: "/careers", label: "Careers", icon: Briefcase },
      { to: "/contact", label: "Contact", icon: MessageCircle },
    ],
  },
] as const;

const Header: FC = () => {
  const { pathname } = useLocation();

  const isActive = (path: string) => pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-gradient-to-b from-white via-white to-white/80 backdrop-blur-lg shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="text-xl font-bold bg-gradient-to-r from-[#0077B5] to-[#00A0DC] bg-clip-text text-transparent">LikedIn.shop</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <div className="relative group">
              <button className="flex items-center gap-1.5 text-gray-700 hover:text-[#0077B5] transition-colors font-medium">
                Services <ChevronDown className="h-4 w-4" />
              </button>
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-white rounded-xl shadow-lg border p-2 w-56 backdrop-blur-xl bg-white/95">
                  <Link 
                    to="/features" 
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-md text-sm ${isActive('/features') ? 'bg-gradient-to-r from-[#0077B5]/10 to-[#00A0DC]/10 text-[#0077B5] font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
                  >
                    <Sparkles className="h-4 w-4" />
                    LinkedIn Likes
                  </Link>
                  <Link 
                    to="/security" 
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-md text-sm ${isActive('/security') ? 'bg-gradient-to-r from-[#0077B5]/10 to-[#00A0DC]/10 text-[#0077B5] font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
                  >
                    <Shield className="h-4 w-4" />
                    Safe & Secure
                  </Link>
                  <Link 
                    to="/testimonials" 
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-md text-sm ${isActive('/testimonials') ? 'bg-gradient-to-r from-[#0077B5]/10 to-[#00A0DC]/10 text-[#0077B5] font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
                  >
                    <Star className="h-4 w-4" />
                    Success Stories
                  </Link>
                </div>
              </div>
            </div>

            <Link 
              to="/pricing" 
              className={`text-gray-700 hover:text-[#0077B5] transition-colors font-medium ${isActive('/pricing') ? 'text-[#0077B5] font-semibold' : ''}`}
            >
              Pricing
            </Link>

            <div className="relative group">
              <button className="flex items-center gap-1.5 text-gray-700 hover:text-[#0077B5] transition-colors font-medium">
                Resources <ChevronDown className="h-4 w-4" />
              </button>
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-white rounded-xl shadow-lg border p-2 w-56 backdrop-blur-xl bg-white/95">
                  <Link 
                    to="/blog" 
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-md text-sm ${isActive('/blog') ? 'bg-gradient-to-r from-[#0077B5]/10 to-[#00A0DC]/10 text-[#0077B5] font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
                  >
                    <BookOpen className="h-4 w-4" />
                    LinkedIn Growth Tips
                  </Link>
                  <Link 
                    to="/help" 
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-md text-sm ${isActive('/help') ? 'bg-gradient-to-r from-[#0077B5]/10 to-[#00A0DC]/10 text-[#0077B5] font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
                  >
                    <HelpCircle className="h-4 w-4" />
                    Help Center
                  </Link>
                  <Link 
                    to="/status" 
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-md text-sm ${isActive('/status') ? 'bg-gradient-to-r from-[#0077B5]/10 to-[#00A0DC]/10 text-[#0077B5] font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
                  >
                    <Activity className="h-4 w-4" />
                    Service Status
                  </Link>
                </div>
              </div>
            </div>

            <div className="relative group">
              <button className="flex items-center gap-1.5 text-gray-700 hover:text-[#0077B5] transition-colors font-medium">
                Company <ChevronDown className="h-4 w-4" />
              </button>
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-white rounded-xl shadow-lg border p-2 w-56 backdrop-blur-xl bg-white/95">
                  <Link 
                    to="/about" 
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-md text-sm ${isActive('/about') ? 'bg-gradient-to-r from-[#0077B5]/10 to-[#00A0DC]/10 text-[#0077B5] font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
                  >
                    <Building2 className="h-4 w-4" />
                    About
                  </Link>
                  <Link 
                    to="/careers" 
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-md text-sm ${isActive('/careers') ? 'bg-gradient-to-r from-[#0077B5]/10 to-[#00A0DC]/10 text-[#0077B5] font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
                  >
                    <Briefcase className="h-4 w-4" />
                    Careers
                  </Link>
                  <Link 
                    to="/contact" 
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-md text-sm ${isActive('/contact') ? 'bg-gradient-to-r from-[#0077B5]/10 to-[#00A0DC]/10 text-[#0077B5] font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    Contact
                  </Link>
                </div>
              </div>
            </div>
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center gap-2 md:gap-4">
            <Button
              asChild
              variant="outline"
              className="hidden md:flex font-medium hover:bg-gray-50/80"
            >
              <a href={APP_LOGIN_URL}>Sign In</a>
            </Button>
            <Button
              asChild
              className="bg-gradient-to-r from-[#0077B5] to-[#00A0DC] px-3 text-white font-medium shadow-md hover:shadow-lg transition-all duration-200 hover:opacity-90 sm:px-4"
            >
              <a href={APP_LOGIN_URL}>
                <span className="sm:hidden">Get Free Likes</span>
                <span className="hidden sm:inline">Get 100 Free Likes</span>
              </a>
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="md:hidden"
                  aria-label="Open navigation menu"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent className="w-[min(90vw,24rem)] overflow-y-auto">
                <SheetTitle className="text-left text-xl text-[#0077B5]">
                  LikedIn.shop
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Main navigation
                </SheetDescription>

                <nav className="mt-8 space-y-7" aria-label="Mobile navigation">
                  <SheetClose asChild>
                    <Link
                      to="/pricing"
                      className={`block rounded-lg px-3 py-2 font-semibold ${
                        isActive("/pricing")
                          ? "bg-[#0077B5]/10 text-[#0077B5]"
                          : "text-gray-800 hover:bg-gray-50"
                      }`}
                    >
                      Pricing
                    </Link>
                  </SheetClose>

                  {MOBILE_NAV_SECTIONS.map((section) => (
                    <div key={section.label}>
                      <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                        {section.label}
                      </p>
                      <div className="space-y-1">
                        {section.links.map((item) => {
                          const Icon = item.icon;

                          return (
                            <SheetClose asChild key={item.to}>
                              <Link
                                to={item.to}
                                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                                  isActive(item.to)
                                    ? "bg-[#0077B5]/10 font-medium text-[#0077B5]"
                                    : "text-gray-700 hover:bg-gray-50"
                                }`}
                              >
                                <Icon className="h-4 w-4" />
                                {item.label}
                              </Link>
                            </SheetClose>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </nav>

                <div className="mt-8 grid gap-3 border-t pt-6">
                  <Button asChild variant="outline">
                    <a href={APP_LOGIN_URL}>Sign In</a>
                  </Button>
                  <Button
                    asChild
                    className="bg-gradient-to-r from-[#0077B5] to-[#00A0DC] text-white"
                  >
                    <a href={APP_LOGIN_URL}>Get 100 Free Likes</a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header; 
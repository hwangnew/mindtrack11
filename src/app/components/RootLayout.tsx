import { Outlet, useLocation, Link } from "react-router";
import { 
  LayoutDashboard, 
  PenLine, 
  TrendingUp, 
  BookOpen, 
  HeartHandshake,
  Menu,
  X,
  Heart,
  Phone
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { cn } from "./ui/utils";

const navigation = [
  { name: "대시보드", href: "/dashboard", icon: LayoutDashboard },
  { name: "일일 기록", href: "/track", icon: PenLine },
  { name: "감정 일기", href: "/journal", icon: Heart },
  { name: "리포트", href: "/report", icon: TrendingUp },
  { name: "정보", href: "/resources", icon: BookOpen },
];

export function RootLayout() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isLanding = location.pathname === "/";
  const isAssessment = location.pathname === "/assessment";

  // Don't show layout on landing or assessment pages
  if (isLanding || isAssessment) {
    return <Outlet />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Emergency Support Banner */}
      <div className="bg-rose-500 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <p className="text-sm">위기 상황이신가요? 즉시 도움을 받으세요</p>
          <Link to="/support">
            <Button size="sm" variant="secondary" className="gap-2">
              <Phone className="w-4 h-4" />
              긴급 지원
            </Button>
          </Link>
        </div>
      </div>

      <div className="flex h-[calc(100vh-48px)]">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:border-r lg:border-gray-200 lg:bg-white/80 lg:backdrop-blur-sm">
          <div className="flex flex-col h-full">
            <div className="p-6">
              <Link to="/dashboard" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold text-xl text-gray-900">MindTrack</span>
              </Link>
            </div>

            <nav className="flex-1 px-3 space-y-1">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors",
                      isActive
                        ? "bg-indigo-50 text-indigo-700"
                        : "text-gray-700 hover:bg-gray-100"
                    )}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="text-sm">{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-gray-200">
              <Link to="/support">
                <Button className="w-full gap-2" variant="outline">
                  <HeartHandshake className="w-4 h-4" />
                  도움 센터
                </Button>
              </Link>
            </div>
          </div>
        </aside>

        {/* Mobile Header */}
        <div className="lg:hidden fixed top-12 left-0 right-0 z-40 bg-white/90 backdrop-blur-sm border-b border-gray-200">
          <div className="flex items-center justify-between p-4">
            <Link to="/dashboard" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-lg">MindTrack</span>
            </Link>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <nav className="border-t border-gray-200 bg-white p-4 space-y-1">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors",
                      isActive
                        ? "bg-indigo-50 text-indigo-700"
                        : "text-gray-700 hover:bg-gray-100"
                    )}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="text-sm">{item.name}</span>
                  </Link>
                );
              })}
              <Link
                to="/support"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Button className="w-full gap-2 mt-4" variant="outline">
                  <HeartHandshake className="w-4 h-4" />
                  도움 센터
                </Button>
              </Link>
            </nav>
          )}
        </div>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="lg:mt-0 mt-16">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

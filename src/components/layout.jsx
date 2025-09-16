import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { User } from "@/entities/User";
import {
  LayoutDashboard,
  Users,
  Droplets,
  FileText,
  Settings,
  User as UserIcon,
  Milk,
  Menu,
  X,
  LogOut,
  Bell
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const navigationItems = [
  { title: "Dashboard", urlKey: "Dashboard", icon: LayoutDashboard },
  { title: "Herd", urlKey: "Herd", icon: Users },
  { title: "Milk Production", urlKey: "Production", icon: Droplets },
  { title: "Customers", urlKey: "Customers", icon: UserIcon },
  { title: "Billing", urlKey: "Billing", icon: FileText },
];

const bottomNavItems = [
    { title: "Settings", urlKey: "Settings", icon: Settings },
    { title: "Profile", urlKey: "Profile", icon: UserIcon },
]

function NavItem({ item, isMobile = false, closeSheet }) {
  const location = useLocation();
  const isActive = location.pathname === createPageUrl(item.urlKey);

  return (
    <Link
      to={createPageUrl(item.urlKey)}
      onClick={isMobile ? closeSheet : undefined}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
        isActive
          ? 'bg-green-600 text-white shadow-md'
          : 'text-gray-600 hover:bg-green-50 hover:text-green-700'
      }`}
    >
      <item.icon className="w-5 h-5" />
      <span className="font-medium">{item.title}</span>
    </Link>
  );
}

export default function Layout({ children, currentPageName }) {
  const [user, setUser] = React.useState(null);
  const [isSheetOpen, setSheetOpen] = React.useState(false);

  React.useEffect(() => {
    const fetchUser = async () => {
      try {
        const currentUser = await User.me();
        setUser(currentUser);
      } catch (e) {
        // Not logged in
      }
    };
    fetchUser();
  }, []);

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  return (
    <div className="min-h-screen flex bg-gray-50/50">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 border-r bg-white">
        <div className="flex items-center gap-3 h-20 px-6 border-b">
            <div className="p-2 bg-green-600 rounded-lg">
                <Milk className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-800">DairyTech</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {navigationItems.map((item) => <NavItem key={item.title} item={item} />)}
        </nav>
        <div className="p-4 border-t">
            <div className="space-y-2">
                {bottomNavItems.map((item) => <NavItem key={item.title} item={item} />)}
            </div>
            <Button variant="ghost" className="w-full justify-start mt-4 text-gray-600 hover:bg-red-50 hover:text-red-600" onClick={() => User.logout()}>
                <LogOut className="w-5 h-5 mr-3"/>
                Logout
            </Button>
        </div>
      </aside>

      {/* Mobile Sheet */}
      {isSheetOpen && (
        <div className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={() => setSheetOpen(false)}></div>
      )}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-white z-50 transform transition-transform duration-300 lg:hidden ${isSheetOpen ? 'translate-x-0' : '-translate-x-full'}`}>
         <div className="flex items-center justify-between h-20 px-6 border-b">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-600 rounded-lg">
                <Milk className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-800">DairyTech</span>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setSheetOpen(false)}>
              <X className="w-6 h-6" />
            </Button>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {navigationItems.map((item) => <NavItem key={item.title} item={item} isMobile closeSheet={() => setSheetOpen(false)} />)}
        </nav>
        <div className="p-4 border-t">
            <div className="space-y-2">
                {bottomNavItems.map((item) => <NavItem key={item.title} item={item} isMobile closeSheet={() => setSheetOpen(false)} />)}
            </div>
             <Button variant="ghost" className="w-full justify-start mt-4 text-gray-600 hover:bg-red-50 hover:text-red-600" onClick={() => User.logout()}>
                <LogOut className="w-5 h-5 mr-3"/>
                Logout
            </Button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="flex items-center justify-between h-20 px-4 sm:px-8 border-b bg-white">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSheetOpen(true)}>
              <Menu className="w-6 h-6" />
            </Button>
            <h1 className="text-xl font-semibold text-gray-800">{currentPageName}</h1>
          </div>
          <div className="flex items-center gap-4">
             <Button variant="ghost" size="icon">
                <Bell className="w-5 h-5 text-gray-600"/>
             </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-3">
                  <Avatar className="w-9 h-9">
                    <AvatarImage src={user?.profile_picture} />
                    <AvatarFallback className="bg-green-100 text-green-700 font-semibold">{getInitials(user?.full_name)}</AvatarFallback>
                  </Avatar>
                  <div className="hidden md:flex flex-col items-start">
                    <span className="font-semibold text-sm">{user?.full_name}</span>
                    <span className="text-xs text-gray-500">{user?.farm_name || 'My Farm'}</span>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link to={createPageUrl('Profile')} className="cursor-pointer">Profile</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to={createPageUrl('Settings')} className="cursor-pointer">Settings</Link></DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => User.logout()} className="text-red-600 cursor-pointer">
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
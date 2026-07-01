import { Link } from 'react-router-dom';
import { Users, Search, Bell, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <div className="bg-emerald-600 p-1.5 rounded-lg">
            <Users className="w-6 h-6 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900">
            COMMUNITY-FIRST
          </span>
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">
            Home
          </Link>
          <Link to="/#states" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">
            Browse States
          </Link>
          <Link to="/#about" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">
            About
          </Link>
        </div>

        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" className="hidden sm:flex text-slate-600">
            <Search className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-slate-600">
            <Bell className="w-5 h-5" />
          </Button>
          <Button className="bg-emerald-600 hover:bg-emerald-700 text-white hidden sm:flex">
            Join Community
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

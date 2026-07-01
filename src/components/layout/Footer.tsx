import { Users, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4 text-white">
              <Users className="w-6 h-6 text-emerald-500" />
              <span className="font-bold text-xl">COMMUNITY-FIRST</span>
            </div>
            <p className="max-w-sm mb-4">
              Connecting Nigerians at home and abroad with their immediate communities. 
              Share ideas, report issues, and stay informed about security, infrastructure, 
              and local developments.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-emerald-400">Browse States</a></li>
              <li><a href="#" className="hover:text-emerald-400">Report an Issue</a></li>
              <li><a href="#" className="hover:text-emerald-400">Share an Idea</a></li>
              <li><a href="#" className="hover:text-emerald-400">Community Safety</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-emerald-400">Help Center</a></li>
              <li><a href="#" className="hover:text-emerald-400">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-emerald-400">Terms of Service</a></li>
              <li><a href="#" className="hover:text-emerald-400">Contact Us</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm">
          <p>&copy; {new Date().getFullYear()} COMMUNITY-FIRST. All rights reserved.</p>
          <p className="flex items-center">
            Made with <Heart className="w-4 h-4 mx-1 text-red-500 fill-red-500" /> for Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { Gamepad2, Github, Twitter, Disc } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-black/90 border-t border-gray-800 pt-16 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col items-center justify-center mb-12 text-center">
          {/* Brand */}
          <div className="space-y-4 max-w-md flex flex-col items-center">
            <Link to="/" className="flex items-center space-x-3">
              <img src="https://dso8.raed.net:455/files/2025100916574601.png" alt="Brixa Logo" className="w-10 h-10 object-contain" />
              <h1 className="text-xl font-bold bg-gradient-to-r from-[#00D4FF] to-[#FF6B35] bg-clip-text text-transparent">
                Brixa
              </h1>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Discover and download the latest premium mobile games. From action-packed adventures to thrilling racing games, find your next gaming obsession at Brixa.
            </p>
            <div className="flex space-x-4 justify-center">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#00D4FF]/20 hover:text-[#00D4FF] transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#FF6B35]/20 hover:text-[#FF6B35] transition-all">
                <Disc className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-white/20 hover:text-white transition-all">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Brixa Gaming Hub. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <span className="text-gray-500 text-sm">Made for Gamers</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

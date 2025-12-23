import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Calculator } from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-white/20 h-16">
      <div className="container mx-auto px-4 h-full flex items-center">
        <div className="w-full flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <Calculator className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              MO'M
            </span>
          </div>
          
          <nav className="flex items-center space-x-6 overflow-x-auto">
            <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors font-medium whitespace-nowrap">Bosh sahifa</Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-600 transition-colors font-medium whitespace-nowrap">Haqida</Link>
            <Link to="/courses" className="text-gray-700 hover:text-blue-600 transition-colors font-medium whitespace-nowrap">Kurslar</Link>
            <Link to="/materials" className="text-gray-700 hover:text-blue-600 transition-colors font-medium whitespace-nowrap">Darslik</Link>
            <Link to="/books" className="text-gray-700 hover:text-blue-600 transition-colors font-medium whitespace-nowrap">Kitoblar</Link>
            <Link to="/formulas" className="text-gray-700 hover:text-blue-600 transition-colors font-medium whitespace-nowrap">Formulalar</Link>
            <Link to="/test" className="text-gray-700 hover:text-blue-600 transition-colors font-medium whitespace-nowrap">Test</Link>
            <Link to="/contact" className="text-gray-700 hover:text-blue-600 transition-colors font-medium whitespace-nowrap">Aloqa</Link>
          </nav>

          <div className="flex items-center space-x-4">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input 
                placeholder="Qidiruv..." 
                className="pl-10 w-64 bg-white/50 border-white/20 focus:bg-white"
              />
            </div>
            <Button variant="outline" size="sm" className="hidden md:flex">
              Admin
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;







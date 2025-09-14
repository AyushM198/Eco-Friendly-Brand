import { Button } from "./ui/button";
import { Leaf, Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white/95 backdrop-blur-sm sticky top-0 z-50 border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Leaf className="h-8 w-8 text-green-600" />
          <span className="text-xl font-medium text-foreground">EcoBreeze</span>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#features" className="text-foreground hover:text-green-600 transition-colors">Features</a>
          <a href="#benefits" className="text-foreground hover:text-green-600 transition-colors">Benefits</a>
          <a href="#impact" className="text-foreground hover:text-green-600 transition-colors">Environmental Impact</a>
          <a href="#testimonials" className="text-foreground hover:text-green-600 transition-colors">Reviews</a>
        </nav>

        <div className="flex items-center space-x-4">
          <Button className="hidden md:inline-flex bg-green-600 hover:bg-green-700 text-white">
            Get Quote
          </Button>
          
          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-white">
          <nav className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            <a href="#features" className="text-foreground hover:text-green-600 transition-colors">Features</a>
            <a href="#benefits" className="text-foreground hover:text-green-600 transition-colors">Benefits</a>
            <a href="#impact" className="text-foreground hover:text-green-600 transition-colors">Environmental Impact</a>
            <a href="#testimonials" className="text-foreground hover:text-green-600 transition-colors">Reviews</a>
            <Button className="bg-green-600 hover:bg-green-700 text-white w-full">
              Get Quote
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
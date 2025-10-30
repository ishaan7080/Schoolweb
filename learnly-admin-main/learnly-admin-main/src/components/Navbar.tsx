import { Link, useLocation } from "react-router-dom";
import { School } from "lucide-react";

const Navbar = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 text-primary font-semibold text-xl hover:opacity-80 transition-opacity">
            <School className="w-6 h-6" />
            <span>SchoolHub</span>
          </Link>
          
          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              to="/add-school"
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                isActive("/add-school")
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              Add School
            </Link>
            <Link
              to="/schools"
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                isActive("/schools")
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              Show Schools
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

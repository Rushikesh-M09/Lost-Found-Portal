import { Link, useLocation, useNavigate } from "react-router";
import { Search, Plus, LogOut, LogIn, User } from "lucide-react";
import { Button } from "./ui/button";
import { useAuth } from "../context/AuthContext";
import { toast } from "sonner";

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isUserAuthenticated, user, logoutUser } = useAuth();

  const handleLogout = () => {
    logoutUser();
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Search className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">
              Lost & Found Portal
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/lost"
              className={`hover:text-blue-600 transition-colors ${
                location.pathname === "/lost"
                  ? "text-blue-600"
                  : "text-gray-600"
              }`}
            >
              Lost Items
            </Link>
            <Link
              to="/found"
              className={`hover:text-blue-600 transition-colors ${
                location.pathname === "/found"
                  ? "text-blue-600"
                  : "text-gray-600"
              }`}
            >
              Found Items
            </Link>
            <Link
              to="/report"
              className={`hover:text-blue-600 transition-colors ${
                location.pathname === "/report"
                  ? "text-blue-600"
                  : "text-gray-600"
              }`}
            >
              Report Item
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            {isUserAuthenticated ? (
              <>
                <div className="hidden md:flex items-center gap-2 text-sm text-gray-600">
                  <User className="h-4 w-4" />
                  <span>{user?.name}</span>
                </div>
                <Link to="/report">
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="h-4 w-4 mr-2" />
                    Report Item
                  </Button>
                </Link>
                <Button variant="outline" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <Link to="/login">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <LogIn className="h-4 w-4 mr-2" />
                  Login
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
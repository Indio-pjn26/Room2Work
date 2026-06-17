import { Link, useLocation } from 'react-router';
import { Building2, User, MessageSquare, Menu, Shield } from 'lucide-react';
import { Button } from './ui/button';
import { useState } from 'react';

export function Navbar() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Simular usuário admin (em produção, viria do contexto de autenticação)
  const isAdmin = true; // Defina como true para mostrar o link do admin

  return (
    <nav className="border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <Building2 className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">Room2Work</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              to="/search"
              className={`text-sm transition-colors ${
                location.pathname === '/search'
                  ? 'text-blue-600 font-medium'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Buscar Salas
            </Link>
            <Link
              to="/owner-dashboard"
              className={`text-sm transition-colors ${
                location.pathname === '/owner-dashboard'
                  ? 'text-blue-600 font-medium'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Área do Proprietário
            </Link>
            {isAdmin && (
              <Link
                to="/admin"
                className={`text-sm transition-colors flex items-center gap-1 ${
                  location.pathname === '/admin'
                    ? 'text-purple-600 font-medium'
                    : 'text-gray-700 hover:text-gray-900'
                }`}
              >
                <Shield className="w-4 h-4" />
                Admin
              </Link>
            )}
            <Link
              to="/chat"
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              <MessageSquare className="w-5 h-5" />
            </Link>
            <Link to="/profile">
              <Button variant="outline" size="sm" className="gap-2">
                <User className="w-4 h-4" />
                Perfil
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-3">
              <Link
                to="/search"
                className="text-sm text-gray-700 hover:text-gray-900 py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Buscar Salas
              </Link>
              <Link
                to="/owner-dashboard"
                className="text-sm text-gray-700 hover:text-gray-900 py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Área do Proprietário
              </Link>
              {isAdmin && (
                <Link
                  to="/admin"
                  className="text-sm text-gray-700 hover:text-gray-900 py-2 flex items-center gap-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Shield className="w-4 h-4" />
                  Administração
                </Link>
              )}
              <Link
                to="/chat"
                className="text-sm text-gray-700 hover:text-gray-900 py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Mensagens
              </Link>
              <Link
                to="/profile"
                className="text-sm text-gray-700 hover:text-gray-900 py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Perfil
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';

function Navbar() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const { totalItems } = useCartStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold">📚 BookHub</Link>
          
          <div className="flex items-center space-x-6">
            <Link to="/books" className="hover:text-blue-200 transition">Books</Link>
            
            {isAuthenticated ? (
              <>
                <Link to="/cart" className="hover:text-blue-200 transition relative">
                  Cart
                  {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {totalItems}
                    </span>
                  )}
                </Link>
                <Link to="/orders" className="hover:text-blue-200 transition">Orders</Link>
                <div className="flex items-center space-x-3">
                  <span className="text-sm">Hello, {user?.firstName}</span>
                  <button onClick={handleLogout} className="bg-blue-700 px-4 py-2 rounded hover:bg-blue-800 transition">
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-blue-200 transition">Login</Link>
                <Link to="/register" className="bg-blue-700 px-4 py-2 rounded hover:bg-blue-800 transition">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
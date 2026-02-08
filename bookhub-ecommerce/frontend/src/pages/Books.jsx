import { useState, useEffect } from 'react';
import { booksAPI, cartAPI } from '../services/api';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';

function Books() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const { isAuthenticated } = useAuthStore();
  const { setCart } = useCartStore();

  useEffect(() => { fetchBooks(); }, []);

  const fetchBooks = async () => {
    try {
      const response = await booksAPI.getAll();
      setBooks(response.data);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!search.trim()) { fetchBooks(); return; }
    try {
      const response = await booksAPI.search(search);
      setBooks(response.data);
    } catch (error) {
      console.error('Error searching books:', error);
    }
  };

  const handleAddToCart = async (bookId) => {
    if (!isAuthenticated) { alert('Please login to add items to cart'); return; }
    try {
      await cartAPI.add(bookId, 1);
      const cartResponse = await cartAPI.get();
      setCart(cartResponse.data);
      alert('Added to cart!');
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Failed to add to cart');
    }
  };

  if (loading) return <div className="text-center">Loading books...</div>;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Browse Books</h1>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search books by title, author..." className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
          <button type="submit" className="btn-primary">Search</button>
          <button type="button" onClick={() => { setSearch(''); fetchBooks(); }} className="btn-secondary">Clear</button>
        </form>
      </div>

      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
        {books.map((book) => (
          <div key={book.id} className="card hover:shadow-lg transition">
            <img src={book.imageUrl || 'https://via.placeholder.com/200x300?text=No+Image'} alt={book.title}
              className="w-full h-64 object-cover rounded-md mb-4" />
            <h3 className="font-semibold text-lg mb-1">{book.title}</h3>
            <p className="text-sm text-gray-600 mb-2">by {book.author}</p>
            <p className="text-xs text-gray-500 mb-3">{book.categoryName}</p>
            <div className="flex justify-between items-center">
              <span className="text-xl font-bold text-blue-600">${book.price}</span>
              <button onClick={() => handleAddToCart(book.id)} disabled={book.stockQuantity === 0}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm transition">
                {book.stockQuantity > 0 ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {books.length === 0 && <div className="text-center text-gray-500 py-12">No books found</div>}
    </div>
  );
}

export default Books;
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="text-center">
      <div className="mb-12">
        <h1 className="text-5xl font-bold mb-4">Welcome to BookHub</h1>
        <p className="text-xl text-gray-600 mb-8">Discover your next favorite book</p>
        <Link to="/books" className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-blue-700 transition inline-block">
          Browse Books
        </Link>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8 mt-16">
        <div className="card">
          <h3 className="text-xl font-semibold mb-2">📚 Wide Selection</h3>
          <p className="text-gray-600">Thousands of books across all genres</p>
        </div>
        <div className="card">
          <h3 className="text-xl font-semibold mb-2">🚚 Fast Delivery</h3>
          <p className="text-gray-600">Get your books delivered quickly</p>
        </div>
        <div className="card">
          <h3 className="text-xl font-semibold mb-2">💰 Best Prices</h3>
          <p className="text-gray-600">Competitive pricing on all books</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
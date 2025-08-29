
import { useEffect, useState } from 'react';
import BookForm from './BookForm.jsx';
import BookList from './BookList.jsx';
import axios from 'axios';
import { axiosInstance } from '../utils/axios.js';
import { Book } from "lucide-react";



const Home = () => {
 
  const [books, setBooks] = useState([]);
  useEffect(() => {
    const fetchBooks = async () => {
      const response = await axios.get('http://localhost:3000/api/v1/books');
      const data = await response.data;
      setBooks(data);
    };
    fetchBooks();
  }, []);


  const addBook = async (newBook) => {
    // In a real app, you would make an API call here
    const bookWithId = await axiosInstance.post('/books', newBook);
    
    setBooks([...books, bookWithId.data[0]]);
  };
  
  // Handle book deletion
  const handleBookDeleted = async (bookId) => {
    const bookWithId = await axiosInstance.delete(`/books/${bookId}`);

    setBooks(books.filter(book => book.id !== bookId));
  };

  return (
    <div className="container mx-auto px-4 py-4 max-w-7xl pb-8">
      <div className="flex items-center mb-4 gap-2 sticky top-4 z-99 backdrop-blur-sm rounded-full w-max mx-auto p-4 justify-center">

      <Book size={16} className=' opacity-80' />
      <h1 className=' w-max  uppercase border-b text-sm'>Books</h1>
      </div>
      <header className="mb-6">
        {/* <h1 className="text-2xl font-bold text-gray-800 mb-1">My Book Collection</h1> */}
        {/* <p className="text-gray-600 text-sm">Manage your favorite books in one place</p> */}
        <img className='w-full h-48 object-cover object-bottom  rounded-sm' src="/Welcom.png" alt="" />
      </header>
      
      <div className="mb-6">
        <BookForm onAddBook={addBook} />
      </div>
      
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-800">All Books</h2>
          <span className="bg-blue-50 text-blue-700 text-sm font-medium px-3 py-1 rounded-full">
            {books.length} {books.length === 1 ? 'book' : 'books'}
          </span>
        </div>
        <BookList books={books} onBookDeleted={handleBookDeleted} />
      </section>
    </div>
  );
};

export default Home;
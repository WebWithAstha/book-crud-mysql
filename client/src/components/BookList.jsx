import BookCard from './BookCard';

const BookList = ({ books, onBookDeleted }) => {
  if (!books || books.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center">
        <p className="text-gray-500">No books found. Add your first book!</p>
      </div>
    );
  }


  // Create a new array copy before reversing to avoid modifying the original
  const reversedBooks = [...books].reverse();


  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {reversedBooks.map(book => (
        <BookCard key={book.id} book={book} onBookDeleted={onBookDeleted} />
      ))} 
    </div>
  );
};

export default BookList;

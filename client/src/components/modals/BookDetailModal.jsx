import { XCircle } from 'lucide-react';

const BookDetailModal = ({ book, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="border-b border-zinc-300 p-4 flex justify-between items-center">
          <h3 className="text-lg font-semibold">Book Details</h3>
          <button 
            onClick={onClose}
            className="text-gray-400  cursor-pointer hover:text-gray-600"
          >
            <XCircle size={24} />
          </button>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-1">
              <div className="border border-zinc-50 rounded-md overflow-hidden h-80">
                <img 
                  src={book.cover}
                  alt={book.title}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=1074&auto=format&fit=crop";
                  }}
                />
              </div>
            </div>
            <div className="md:col-span-1 space-y-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">{book.title}</h2>
                <div className="flex items-center mt-2">
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg 
                        key={star}
                        className={`w-5 h-5 ${star <= 4 ? 'text-yellow-400' : 'text-gray-300'}`} 
                        fill="currentColor" 
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <span className="ml-2 text-sm text-gray-600">4.0/5.0</span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500">Author</h3>
                <p className="text-gray-800">John Doe</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500">Description</h3>
                <p className="text-gray-800 whitespace-pre-line">{book.desc}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500">ID</h3>
                <p className="text-gray-800">{book.id}</p>
              </div>
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button 
              onClick={onClose}
              className="px-4 py-2 text-xs cursor-pointer bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetailModal;

import { useState } from 'react';
import {  Edit2, Trash2 } from 'lucide-react';
import BookDetailModal from './modals/BookDetailModal';
import EditBookModal from './modals/EditBookModal';
import DeleteConfirmModal from './modals/DeleteConfirmModal';
import { axiosInstance } from '../utils/axios';

const BookCard = ({ book, onBookDeleted }) => {
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [editFormData, setEditFormData] = useState({
    title: book.title,
    desc: book.desc,
    cover: book.cover
  });

  // Handle edit form changes
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle edit form submission
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const {data} = await axiosInstance.post('/books/update', { id: book.id, ...editFormData })

       book.title  = data[0].title
       book.desc   = data[0].desc
       book.cover  = data[0].cover

    setShowEditModal(false);
  };


  // Handle delete confirmation
  const handleDelete = async () => {
   // console.log("Deleted book: ", data)
    setShowDeleteConfirm(false);
    // Call the callback to remove the book from UI
    if (onBookDeleted) {
      onBookDeleted(book.id);
    }
  };

  return (
    <>
      <div className="bg-white rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-gray-100">
        <div className="h-56 overflow-hidden relative">
          <img 
            src={book.cover} 
            alt={book.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=1074&auto=format&fit=crop";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end">
            <div className="p-4 text-white">
              <p className="font-medium text-sm">View details</p>
            </div>
          </div>
        </div>
        <div className="p-5">
          <div className="flex justify-between items-start mb-2">
            <h3 className=" font-semibold text-gray-800 line-clamp-1">{book.title}</h3>
            {/* <span className="px-2 py-1 text-xs bg-blue-50 text-blue-600 rounded-full">ID: {book.id}</span> */}
          </div>
          <p className="text-gray-600 text-xs opacity-70 mb-3 line-clamp-2">{book.desc}</p>
          <div className="flex justify-between items-center pt-2 border-t border-gray-100">
            <div className="flex gap-2">
              <button 
                onClick={() => setShowEditModal(true)}
                className="px-2 py-1.5 text-xs border border-gray-200 font-medium text-gray-400 cursor-pointer rounded hover:bg-gray-100 transition-colors flex items-center gap-1"
              >
                <Edit2 size={14} />
                {/* Edit */}
              </button>
              <button 
                onClick={() => setShowDeleteConfirm(true)}
                className="px-2 py-1.5 text-xs border border-red-200 font-medium text-red-400 cursor-pointer rounded hover:bg-red-50 transition-colors flex items-center gap-1"
              >
                <Trash2 size={14} />
                {/* Delete */}
              </button>
            </div>
            <button 
              onClick={() => setShowDetailModal(true)}
              className="px-3 py-1.5 text-xs font-medium bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition-colors flex items-center gap-1"
            >
              {/* <BookOpen size={14} /> */}
              Details
            </button>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {showEditModal && <EditBookModal book={book} editFormData={editFormData} handleEditChange={handleEditChange} handleEditSubmit={handleEditSubmit} onClose={() => setShowEditModal(false)} />}

      {/* Detail Modal */}
      {showDetailModal && <BookDetailModal book={book} onClose={() => setShowDetailModal(false)} />}

      {/* Delete Confirmation */}
      {showDeleteConfirm && <DeleteConfirmModal book={book} onDelete={handleDelete} onClose={() => setShowDeleteConfirm(false)} />}
    </>
  );
};

export default BookCard;
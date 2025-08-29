import e from 'express';
import * as bookDao from '../dao/book.dao.js'
export const getBooks =async ()=>{
    const books = await bookDao.getAllBooks();
    return books;
};

export const createBook = async (bookData)=>{
    const newBook = await bookDao.createBook(bookData);
    return newBook;
}

export const updateBook = async (bookData)=>{
    const updatedBook = await bookDao.updateBook(bookData);
    return updatedBook;
}

export const deleteBook = async (bookId) => {
    const result = await bookDao.deleteBook(bookId);
    return result;
};
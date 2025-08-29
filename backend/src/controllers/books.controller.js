import e from 'express';
import * as bookService from '../services/books.service.js'

export const getBooks = async (req,res)=>{
    try {

        const books = await bookService.getBooks();
        res.status(200).json(books);
        
    } catch (error) {
        console.log("Error fetching books.",error);
        res.status(500).json("Error fetching books",error);
        
    }
};

export const createBook = async (req,res)=>{
    try {
        const newBook = await bookService.createBook(req.body);
        console.log(req.body)
        res.status(201).json(newBook);
    } catch (error) {
        console.log("Error creating book.", error);
        res.status(500).json("Error creating book", error);
    }
}

export const updateBook =  async (req,res)=>{
    try {
        const updatedBook = await bookService.updateBook(req.body);
        res.status(200).json(updatedBook);
    } catch (error) {
        console.log("Error updating book.", error);
        res.status(500).json("Error updating book", error);
        
    }
}

export const deleteBook = async (req, res) => {
    try {
        const result = await bookService.deleteBook(req.params.id);
        res.status(200).json(result);
    } catch (error) {
        console.log("Error deleting book.", error);
        res.status(500).json("Error deleting book", error);
    }
};
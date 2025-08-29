import express from "express";
import {
     getBooks,
     createBook,
     updateBook,
     deleteBook

 } from "../controllers/books.controller.js";
const router =  express.Router();

// GET /books
router.get('/',getBooks);

// POST /books
router.post('/', createBook);

// POST /books/update
router.post('/update', updateBook);

// DELETE /books
router.delete('/:id', deleteBook);


export default router;
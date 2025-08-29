import { db } from "../config/db.js";

// Helper function to execute queries
const executeQuery = (query, params = []) => {
    return new Promise((resolve, reject) => {
        db.query(query, params, (err, data) => {
            if (err) {
                console.error("Database error:", err);
                reject(new Error(`Database error: ${err.message}`, { cause: err }));
            } else {
                // console.log("data is " ,data)
                resolve(data);
            }
        });
    });
};


export const createBook = async (bookData) => {
    // console.log(bookData)
    const query = "INSERT INTO books (title,`desc`,cover) VALUES (?)";
    const values = [bookData.title, bookData.desc, bookData.cover];
    const result = await executeQuery(query,[values]);
    
    const insertedBook = await executeQuery("SELECT * FROM books WHERE id = ?",[result.insertId])
    return insertedBook;
}
export const getAllBooks = async () => {
    const query = "SELECT * FROM books";
    return executeQuery(query);
};

export const updateBook = async (bookData)=>{
    const query = "UPDATE books SET title = ?,`desc` = ?,cover=? WHERE id = ?";
    const values = [bookData.title,bookData.desc,bookData.cover, bookData.id];
    await executeQuery(query, values);
    const updateBook = await executeQuery("SELECT * FROM books WHERE id = ?",bookData.id);
    return updateBook;
}

export const deleteBook = async (bookId)=>{
    const query = "DELETE FROM books WHERE id =?";
    await executeQuery(query, [bookId]);
    return { success: true , message: "Book deleted successfully" };
}
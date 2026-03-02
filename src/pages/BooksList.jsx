import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function BooksList() {
  let [books, setBooks] = useState();

  useEffect(() => {
    getAllBooks();
  }, []);

  let baseUrl = "http://127.0.0.1:8000/";

  async function getAllBooks() {
    let url = `${baseUrl}/books/`;

    let response = await axios.get(url);

    if (response.status === 200) {

        console.log(response)
      setBooks(response.data.results);
    } else {
      console.log("error in fetching books");
    }
  }
  return (
    <>
      <div className="container py-5 mt-3 bg-light">
        <h1 className="text-center mb-4">📚 Book List</h1>
        {(localStorage.getItem('role')==='Admin')?(
          <div className="d-flex justify-content-end">
          <Link to={'/book-create'} className="btn btn-primary my-2">Create a Book</Link>
        </div>
        ):(
          <></>
        )}
        
        <div className="row g-4">
          {books?.map((book) => (
            <Link className="col-md-4 text-decoration-none" to={`/book-details/${book.uuid}`} key={book.id}>
              <div className="card shadow-sm h-100">
                <img
                  src= {`${baseUrl}${book.photo}`}
                  className="card-img-top"
                  alt="Book Cover 1"
                  style={{height:"400px" , objectFit:"fill"}}
                />
                <div className="card-body">
                  <h5 className="card-title">{book.title}</h5>
                  <p className="card-text text-muted">Author: {book.author.name} </p>
                  <p className="card-text text-muted">Published Year: {book.published_year} </p>
                  <p className="card-text text-muted">Price: ₹{book.price} </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

export default BooksList;

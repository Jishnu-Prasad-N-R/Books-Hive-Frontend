import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

function BookDetails() {
  let baseUrl = "http://127.0.0.1:8000";

  let token = localStorage.getItem('accessToken')

  let headers = { Authorization: `Bearer ${token}` };

  let redirect = useNavigate();

  let { uuid } = useParams();

  let [book, setBook] = useState();

  useEffect(() => {
    getBookDetails();
  }, [uuid]);

  async function getBookDetails() {
    let response = await axios.get(`${baseUrl}/books/${uuid}/`);

    if (response.status === 200) {
      setBook(response.data);
    } else {
      console.log("error fetching book details");
    }
  }

  async function deleteBook() {
    let response = await axios.delete(`${baseUrl}/books/${uuid}/`, { headers });

    if (response.status === 200) {
      console.log(response.data.msg);

      redirect("/");
    } else {
      console.log("failed to delete book");
    }
  }
  return (
    <>
      <div className="container mt-5">
        <div className="card shadow-lg">
          <div className="row g-0">
            {/* Book Cover */}
            <div className="col-md-4">
              <img
                src={`${baseUrl}${book?.photo}`}
                alt={book?.title}
                style={{
                  width: "280px",
                  height: "420px",
                  objectFit: "cover",
                }}
                className="rounded-start"
              />
            </div>

            {/* Book Details */}
            <div className="col-md-8">
              <div className="card-body">
                <h2 className="card-title">{book?.title}</h2>
                <p className="card-text">
                  <strong>Author:</strong> {book?.author.name} <br />
                  <strong>Type:</strong> {book?.type.name} <br />
                  <strong>Published Year:</strong> {book?.published_year} <br />
                  <strong>Pages:</strong> {book?.no_of_pages} <br />
                  <strong>Price:</strong> ₹ {book?.price}
                </p>
                <div className="d-flex gap-2">
                  <Link to={"/"} className="btn btn-primary">
                    Back to Books
                  </Link>
                  {(localStorage.getItem('role')==='Admin')?(<Link
                    to={`/book-edit/${book?.uuid}`}
                    className="btn btn-warning"
                  >
                    Edit
                  </Link>):(<></>)}
                  {(localStorage.getItem('role')==='Admin')?(<button className="btn btn-danger" onClick={deleteBook}>
                    Delete
                  </button>):(<></>)}
                  
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default BookDetails;

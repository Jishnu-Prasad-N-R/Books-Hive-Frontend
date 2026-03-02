import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function BookType() {
  let [bookTypes, setBookTypes] = useState([]);

  useEffect(() => {
    getAllBookTypes();
  }, []);

  let baseUrl = "http://127.0.0.1:8000";

  let token = localStorage.getItem("accessToken");
  let headers = { Authorization: `Bearer ${token}` };

  async function getAllBookTypes() {
    // 🚨 THE FIX: Changed from /types/ to /book-types/ to match your Django urls.py
    let url = `${baseUrl}/book-types/`;

    try {
      let response = await axios.get(url, { headers });

      if (response.status === 200) {
        // Postman confirmed your data is a direct array, so we can set it directly!
        setBookTypes(response.data);
      } else {
        console.log("Error fetching book types");
      }
    } catch (error) {
      console.error("Failed to fetch book types:", error);
    }
  }

  return (
    <>
      <div className="container py-5 mt-3 bg-light">
        <h1 className="text-center mb-4">🏷️ Book Types</h1>
        {localStorage.getItem("role") === "Admin" ? (
          <div className="d-flex justify-content-end">
            {/* Changed button to primary blue to match your second screenshot perfectly */}
            <Link
              className="btn btn-primary my-2 nav-link active"
              to={"/type-create/"}
            >
              + Add Book Type
            </Link>
          </div>
        ) : (
          <></>
        )}

        <div className="card shadow-sm">
          <div className="card-body p-0">
            <table className="table table-striped table-hover mb-0">
              <thead className="table-dark">
                <tr>
                  <th scope="col" className="ps-4">
                    #
                  </th>
                  <th scope="col">Type Name</th>
                </tr>
              </thead>
              <tbody>
                {bookTypes && bookTypes.length > 0 ? (
                  bookTypes.map((type, index) => (
                    <tr key={type.uuid || index}>
                      <th scope="row" className="ps-4">
                        {index + 1}
                      </th>
                      <td>{type.name}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="2" className="text-center py-4 text-muted">
                      No book types found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

export default BookType;

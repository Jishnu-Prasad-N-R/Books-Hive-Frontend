import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Authors() {
  let [authors, setAuthors] = useState([]);

  useEffect(() => {
    getAllAuthors();
  }, []);

  let baseUrl = "http://127.0.0.1:8000";

  let token = localStorage.getItem("accessToken");
  let headers = { Authorization: `Bearer ${token}` };

  async function getAllAuthors() {
    let url = `${baseUrl}/authors/`;

    try {
      let response = await axios.get(url, { headers });

      if (response.status === 200) {
        setAuthors(response.data);
      } else {
        console.log("Error fetching authors");
      }
    } catch (error) {
      console.error("Failed to fetch authors:", error);
    }
  }

  return (
    <>
      <div className="container py-5 mt-3 bg-light">
        <h1 className="text-center mb-4">✍️ Authors</h1>
        {localStorage.getItem("role") === "Admin" ? (
          <div className="d-flex justify-content-end">
            <Link className="btn btn-primary my-2" to={"/author-create/"}>
              + Add Author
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
                  <th scope="col">Author Name</th>
                  <th scope="col">Date of Birth</th>
                </tr>
              </thead>
              <tbody>
                {authors && authors.length > 0 ? (
                  authors.map((author, index) => (
                    <tr key={author.uuid || index}>
                      <th scope="row" className="ps-4">
                        {index + 1}
                      </th>
                      <td>{author.name}</td>
                      {/* Note: Change 'date_of_birth' if your Django model uses a different field name, like 'dob' */}
                      <td>{author.dob}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="text-center py-4 text-muted">
                      No authors found.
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

export default Authors;

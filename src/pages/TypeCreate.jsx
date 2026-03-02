import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function TypeCreate() {

  let baseUrl = 'http://127.0.0.1:8000'
  let redirect = useNavigate()

  let token = localStorage.getItem('accessToken')
  let headers = { 'Authorization': `Bearer ${token}` }

  async function handleSubmit(event) {
    event.preventDefault()

    let typeData = new FormData(event.target)

    try {

      let response = await axios.post(`${baseUrl}/book-types/`, typeData, { headers })

      if (response.status === 200 || response.status === 201) {
        console.log(response.data.msg)

        redirect('/book-type/')
      } else {
        console.log('Error creating book type')
      }
    } catch (error) {
      console.error('Failed to submit form:', error)
    }
  }

  return (
    <>
      <div className="container mt-5">
        <div className="card shadow" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <div className="card-header bg-primary text-white">
            <h4 className="mb-0">Add a New Book Type</h4>
          </div>
          <div className="card-body">
            <form onSubmit={(event) => handleSubmit(event)}>

              <div className="mb-3">
                <label className="form-label">Type Name</label>
                <input type="text" name="name" maxLength="50" className="form-control" placeholder="e.g. Novel, Biography" required />
              </div>

              <button type="submit" className="btn btn-success w-100">Submit</button>

            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default TypeCreate
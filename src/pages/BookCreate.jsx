import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function BookCreate() {

    let baseUrl = 'http://127.0.0.1:8000'

    let redirect = useNavigate()

    let token = localStorage.getItem('accessToken')

    let headers = {'Authorization':`Bearer ${token}`}

    useEffect(()=>{getBookTypes()},[])

    useEffect(()=>{getBookAuthors()},[])

    let [types,setTypes] = useState()

    let [authors,setAuthors] = useState()

    async function getBookTypes(){

        let response = await axios.get(`${baseUrl}/book-types/`)

        if (response.status === 200){

            setTypes(response.data)

        }

        else{

            console.log('error fecthing types')
        }
    }

    async function getBookAuthors(){

        let response = await axios.get(`${baseUrl}/authors/`)

        if (response.status === 200){

            setAuthors(response.data)

        }

        else{

            console.log('error fecthing authors')
        }
    }

async function handleSubmit(event) {

    event.preventDefault()

    let bookData = new FormData(event.target)
    
    let response = await axios.post(`${baseUrl}/books/`,bookData,{headers})

    if (response.status ===200){

        console.log(response.data.msg)

        redirect('/')
    }

    else{

        console.log('error creating book')
    }
    
}    
  return (
    <>
    
        <div className="container mt-5">
      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">Add a New Book</h4>
        </div>
        <div className="card-body">
          <form encType='multipart/form-data' onSubmit={(event)=>handleSubmit(event)}>

            <div className="mb-3">
              <label className="form-label">Title</label>
              <input type="text" name="title" maxLength="50" className="form-control" required />
            </div>

            <div className="mb-3">
              <label className="form-label">Photo</label>
              <input type="file" name="photo" accept="image/*" className="form-control" required />
            </div>

            <div className="mb-3">
              <label className="form-label">Type</label>
              <select name="type" id="" className='form-select'>
                {types?.map(type=>(

                    <option id={type.id} value={type.id}>{type.name}</option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Published Year</label>
              <input type="number" name="published_year" min="1700" max="3000" className="form-control" required />
            </div>

            <div className="mb-3">
              <label className="form-label">Number of Pages</label>
              <input type="number" name="no_of_pages" className="form-control" required />
            </div>

            <div className="mb-3">
              <label className="form-label">Author</label>
              <select name="author" id="" className='form-select'>
                {authors?.map(author=>(

                    <option id={author.id} value={author.id}>{author.name}</option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Price</label>
              <input type="number" step="0.01" name="price" className="form-control" required />
            </div>

            <button type="submit" className="btn btn-success w-100">Submit</button>
          </form>
        </div>
      </div>
    </div>

    </>
  )
}

export default BookCreate
import axios from 'axios'
import React from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {

    let baseUrl = 'http://127.0.0.1:8000'

    let redirect = useNavigate()

    async function handleSubmit(event){

        event.preventDefault()

        let loginData = new FormData(event.target)

        let response = await axios.post(`${baseUrl}/login/`,loginData)

        if (response.status === 200){

            localStorage.setItem('accessToken',response.data.access_token)

            localStorage.setItem('role',response.data.role)

            redirect('/')

            window.location.reload()
        }
        else(

            console.log(response.data.msg)
        )
    }
  return (
    <>

        <div className="container mt-5">
      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">Login</h4>
        </div>
        <div className="card-body">
          <form onSubmit={event =>{handleSubmit(event)}}>

            <div className="mb-3">
              <label className="form-label">Username</label>
              <input type="text" name="username" maxLength="50" className="form-control" required />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input type="password" name="password"  className="form-control" required />
            </div>

            <button type="submit" className="btn btn-success w-100">Login</button>
          </form>
        </div>
      </div>
    </div>

    </>
  )
}

export default Login
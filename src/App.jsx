import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import BooksList from './pages/BooksList'
import Header from './components/Header'
import Footer from './components/Footer'
import BookDetails from './pages/BookDetails'
import BookCreate from './pages/BookCreate'
import BookEdit from './pages/BookEdit'
import BookType from './pages/BookType'
import TypeCreate from './pages/TypeCreate'
import Authors from './pages/Authors'
import AuthorCreate from './pages/AuthorCreate'
import Login from './pages/Login'


function App() {
  return (
    <>
    
     <BrowserRouter>

     <Header/>

     <Routes>

      <Route path='/' element={<BooksList/>}/>
      <Route path='/book-details/:uuid/' element={<BookDetails/>}/>
      <Route path='/book-edit/:uuid/' element={<BookEdit/>}/>
      <Route path='/book-type/' element={<BookType/>}/>
      <Route path='/authors/' element={<Authors/>}/>
      <Route path='/author-create/' element={<AuthorCreate/>}/>
      <Route path='/type-create/' element={<TypeCreate/>}/>
      <Route path='/book-create/' element={<BookCreate/>}/>
      <Route path='/login/' element={<Login/>}/>

     </Routes>

     <Footer/> 
     
     </BrowserRouter>
    
    </>
  )
}

export default App
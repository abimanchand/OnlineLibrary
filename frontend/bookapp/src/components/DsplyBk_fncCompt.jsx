import React, {useState,useEffect} from 'react'
import {useLocation} from 'react-router-dom'
import DisplayData from './DisplayData'
import api, {errorText} from '../api'

export default function FncDisplayBooks() {
  const [books,setBooks] = useState(null)
  const [error,setError] = useState('')
  const {state} = useLocation()
  useEffect(() => {
    let active = true
    api.get('/allbooks').then(res => {if(active) setBooks(res.data)})
      .catch(err => {if(active) setError(errorText(err))})
    return () => {active = false}
  },[])
  return <>
    <h2>Book List</h2>
    {state?.notice && <p role="status">{state.notice}</p>}
    {error ? <p role="alert">{error}</p> : books === null ? <p>Loading books…</p> :
      books.length ? <DisplayData books={books}/> : <p>No books yet. Select Add a Book to begin.</p>}
  </>
}

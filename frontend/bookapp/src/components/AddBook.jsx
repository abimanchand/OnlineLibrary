import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api, { errorText } from '../api'

const empty = {booktitle:'', author:'', Topic:'Computer Science', formate:'Hard Copy', PubYear:1990}

export default function Book_Form({ initial = empty, id }) {
  const [state,setState] = useState(initial)
  const [busy,setBusy] = useState(false)
  const [error,setError] = useState('')
  const navigate = useNavigate()
  function handleChange(e) {
    const {name,value} = e.target
    setState(previous => ({...previous, [name]:value}))
  }
  async function onSubmit(e) {
    e.preventDefault()
    setBusy(true)
    const {booktitle, author, Topic, formate, PubYear} = state
    try {
      const data = {booktitle:booktitle.trim(), author:author.trim(), Topic, formate, PubYear:Number(PubYear)}
      const response = await api.post(id ? '/updatebook/' + id : '/addbooks', data)
      navigate('/DisplayBooksF1', {replace:true,state:{notice:data.booktitle + ' · ' + response.data.message}})
    } catch (err) {setError(errorText(err)); setBusy(false)}
  }
  return <form onSubmit={onSubmit}>
    <h2>{id ? 'Update Book' : 'Add Book'}</h2>
    <div className="fields">
      <label>Book Title<input className="form-control" name="booktitle" required value={state.booktitle} onChange={handleChange}/></label>
      <label>Book Authors<input className="form-control" name="author" required value={state.author} onChange={handleChange}/></label>
      <label>Book Topic<select className="form-select" name="Topic" value={state.Topic} onChange={handleChange}>
        {['Computer Science','Programming','Data Science','AI','Engineering'].map(t => <option key={t}>{t}</option>)}
      </select></label>
      <fieldset><legend>Format</legend>
        {['Hard Copy','Electronic Copy'].map(f => <label className="choice" key={f}>
          <input type="radio" name="formate" value={f} checked={state.formate===f} onChange={handleChange}/> {f}
        </label>)}
      </fieldset>
    </div>
    <label className="year">Publication Year <output>{state.PubYear}</output>
      <input className="form-range" type="range" name="PubYear" min="1980" max="2025" value={state.PubYear} onChange={handleChange}/>
    </label>
    <div className="scale"><span>1980</span><span>2025</span></div>
    {error && <p role="alert">{error}</p>}
    <button className="btn btn-primary" disabled={busy}>{id ? 'Update Book' : 'Add this book'}</button>
    {id && <Link className="ms-4" to="/DisplayBooksF1">Cancel</Link>}
  </form>
}

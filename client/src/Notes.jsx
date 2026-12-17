import React, { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { api } from "./api"

export function Notes() {
  const [notes, setNotes] = useState(null)
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")
  useEffect(() => {
    api("/notes").then(setNotes).catch(err => setError(err.message))
  }, [])

  async function remove(id) {
    if (!window.confirm("Delete this note permanently?")) return
    setError("")
    setMessage("")
    try {
      await api("/notes/" + id, "DELETE")
      setNotes(list => list.filter(note => note._id !== id))
      setMessage("Note deleted.")
    } catch (err) {
      setError(err.message)
    }
  }

  return <>
    <div className="row"><h2>My Notes</h2><Link className="button" to="/notes/new">+ Create Note</Link></div>
    {error && <p role="alert">{error}</p>}
    {message && <p role="status">{message}</p>}
    {!notes && !error && <p>Loading notes…</p>}
    {notes?.length === 0 && <section>No notes yet. Create your first note to get started.</section>}
    <div className="grid">{notes?.map(note => <article key={note._id}>
      <small>UPDATED {new Date(note.updatedAt).toLocaleDateString()}</small>
      <h3>{note.title}</h3><p>{note.content}</p>
      <div className="actions">
        <Link to={"/notes/" + note._id + "/edit"}>Edit</Link>
        <button className="danger" onClick={() => remove(note._id)}>Delete</button>
      </div>
    </article>)}</div>
  </>
}

export function Editor() {
  const { id } = useParams()
  const [note, setNote] = useState(null)
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (id) api("/notes/" + encodeURIComponent(id)).then(setNote).catch(err => setError(err.message))
  }, [id])

  async function save(event) {
    event.preventDefault()
    setBusy(true)
    const fields = Object.fromEntries(new FormData(event.currentTarget))
    try {
      if (id) await api("/notes/" + note._id, "PATCH", fields)
      else await api("/notes", "POST", fields)
      navigate("/notes", { state: { message: id ? "Note updated." : "Note created." } })
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return <section>
    <h1>{id ? "Edit Note" : "Create Note"}</h1>
    {error && <p role="alert">{error}</p>}
    {id && !note ? <Link to="/notes">Back to notes</Link> :
      <form onSubmit={save}>
        <label>Title<input name="title" defaultValue={note?.title} required /></label>
        <label>Content<textarea rows="9" name="content" defaultValue={note?.content} required /></label>
        <div className="actions"><button disabled={busy}>Save Note</button><Link to="/notes">Cancel</Link></div>
      </form>}
  </section>
}

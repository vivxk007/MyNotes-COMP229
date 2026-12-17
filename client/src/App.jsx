import React, { useState } from "react"
import { Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom"
import Account from "./Account"
import { Notes, Editor } from "./Notes"

export default function App() {
  const [signedIn, setSignedIn] = useState(!!sessionStorage.getItem("token"))
  const navigate = useNavigate()
  const location = useLocation()

  function signOut(message) {
    sessionStorage.removeItem("token")
    setSignedIn(false)
    navigate("/", { replace: true, state: { message } })
  }

  function privatePage(page) {
    return signedIn ? page : <Navigate to="/signin" replace />
  }

  const home = <>
    <section className="hero">
      <img src="/mynotes-logo.png" alt="MyNotes logo" />
      <div>
        <small>PERSONAL FLIGHT BAG</small>
        <h1>{signedIn ? "MyNotes" : "Welcome to MyNotes"}</h1>
        <p>Keep your checklists, ideas and daily notes in one private place.</p>
        {!signedIn && <div className="actions">
          <Link className="button" to="/signup">Sign Up</Link>
          <Link to="/signin">Sign In</Link>
        </div>}
      </div>
    </section>
    {signedIn && <Notes />}
  </>

  return <>
    <header><nav aria-label="Main">
      <Link className="brand" to="/"><img src="/mynotes-logo.png" alt="" />MyNotes</Link>
      <NavLink to="/">Home</NavLink>
      {signedIn ? <>
        <NavLink to="/notes">My Notes</NavLink>
        <NavLink to="/users">Users</NavLink>
        <NavLink to="/profile">My Profile</NavLink>
        <button onClick={() => signOut("Signed out.")}>Sign Out</button>
      </> : <>
        <NavLink to="/signup">Sign Up</NavLink>
        <NavLink to="/signin">Sign In</NavLink>
      </>}
    </nav></header>
    <main>
      {location.state?.message && <p role="status">{location.state.message}</p>}
      {location.search === "?expired=1" && <p role="alert">Session expired. Please sign in again.</p>}
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={home} />
        {["signin", "signup"].map(page => <Route key={page} path={"/" + page}
          element={signedIn ? <Navigate to="/" replace /> :
            <Account page={page} onLogin={() => setSignedIn(true)} />} />)}
        <Route path="/notes" element={privatePage(<Notes />)} />
        <Route path="/notes/new" element={privatePage(<Editor />)} />
        <Route path="/notes/:id/edit" element={privatePage(<Editor />)} />
        <Route path="/users" element={privatePage(<Account page="users" />)} />
        <Route path="/profile" element={privatePage(<Account page="profile" signOut={signOut} />)} />
        <Route path="*" element={<section><h1>Page not found</h1><Link to="/">Home</Link></section>} />
      </Routes>
    </main>
  </>
}

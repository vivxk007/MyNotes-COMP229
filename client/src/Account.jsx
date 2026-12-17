import React, { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { api } from "./api"

export default function Account({ page, onLogin, signOut }) {
  const profile = page === "profile"
  const [user, setUser] = useState(null)
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()
  const title = { signup: "Sign Up", signin: "Sign In", profile: "My Profile", users: "Users" }

  useEffect(() => {
    if (profile || page === "users") {
      api("/users/me").then(setUser).catch(err => setError(err.message))
    }
  }, [page, profile])

  async function submit(event) {
    event.preventDefault()
    const fields = Object.fromEntries(new FormData(event.currentTarget))
    setBusy(true)
    setError("")
    try {
      if (profile) {
        if (!fields.password) delete fields.password
        await api("/users/me", "PATCH", fields)
        navigate("/users", { state: { message: "Profile updated." } })
      } else {
        const path = page === "signup" ? "/users/register" : "/users/login"
        const data = await api(path, "POST", fields)
        sessionStorage.setItem("token", data.token)
        onLogin()
        navigate("/", { replace: true, state: { message: "Welcome, " + data.user.name + "!" } })
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  async function remove() {
    if (!window.confirm("Permanently delete your account and all your notes?")) return
    setBusy(true)
    try {
      await api("/users/me", "DELETE")
      signOut("Account deleted.")
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  if ((profile || page === "users") && !user) {
    return error ? <p role="alert">{error}</p> : <p>Loading profile…</p>
  }

  if (page === "users") return <section>
    <h1>Users</h1><small>CURRENT ACCOUNT</small>
    <h2>{user.name}</h2><p>{user.email}</p>
    <Link to="/profile">Manage my profile</Link>
  </section>

  return <section>
    <h1>{title[page]}</h1>
    <form onSubmit={submit}>
      {page !== "signin" && <label>Name<input name="name" defaultValue={user?.name} required /></label>}
      <label>Email<input name="email" type="email" defaultValue={user?.email} required /></label>
      <label>{profile ? "New password (optional)" : "Password"}
        <input name="password" type="password" required={!profile} minLength={8}
          autoComplete={page === "signin" ? "current-password" : "new-password"} />
      </label>
      {page !== "signin" && <span>Use at least 8 characters and at most 72 bytes.</span>}
      {error && <p role="alert">{error}</p>}
      <button disabled={busy}>{profile ? "Save Changes" : title[page]}</button>
      {profile && <button type="button" className="danger" disabled={busy} onClick={remove}>Delete Account</button>}
    </form>
  </section>
}

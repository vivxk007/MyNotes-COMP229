const base = import.meta.env.VITE_API_URL || "http://localhost:5000/api"

export async function api(path, method = "GET", fields) {
  const token = sessionStorage.getItem("token")
  const headers = {}
  if (token) headers.Authorization = "Bearer " + token
  if (fields) headers["Content-Type"] = "application/json"

  const response = await fetch(base + path, {
    method, headers, body: JSON.stringify(fields)
  })
  if (response.status === 204) return
  if (response.status === 401 && token && token === sessionStorage.getItem("token")) {
    sessionStorage.removeItem("token")
    window.location.replace("/signin?expired=1")
    throw new Error("Please sign in again.")
  }
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}

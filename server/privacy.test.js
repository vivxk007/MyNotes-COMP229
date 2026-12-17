const assert = require("node:assert/strict")
const { randomUUID } = require("node:crypto")

async function request(path, method, token, body, status) {
  const response = await fetch("http://localhost:5051/api" + path, {
    method,
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
    body: JSON.stringify(body)
  })
  assert.equal(response.status, status)
  if (status !== 204) return response.json()
}

async function testPrivacy() {
  const tokens = []
  try {
    for (const name of ["Alice", "Bob"]) {
      const account = await request("/users/register", "POST", "", {
        name, email: randomUUID() + "@example.com", password: randomUUID()
      }, 201)
      tokens.push(account.token)
      assert.equal(account.user.password, undefined)
    }
    const [alice, bob] = tokens
    const note = await request("/notes", "POST", alice, { title: "Private", content: "Test" }, 201)
    const path = "/notes/" + note._id
    assert.deepEqual(await request("/notes", "GET", bob, undefined, 200), [])
    await request(path, "GET", bob, undefined, 404)
    await request(path, "PATCH", bob, { title: "Changed" }, 404)
    await request(path, "DELETE", bob, undefined, 404)
    assert.equal((await request(path, "GET", alice, undefined, 200)).title, "Private")
  } finally {
    for (const token of tokens) await request("/users/me", "DELETE", token, undefined, 204)
  }
  console.log("Passed account privacy, note isolation and cleanup")
}
testPrivacy()

import React from "react"
import { test, expect, afterEach } from "vitest"
import { render, screen, cleanup } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import App from "./App"

afterEach(cleanup)

test("guest home offers registration and hides notes", () => {
  render(<MemoryRouter><App /></MemoryRouter>)
  expect(screen.getByText("Welcome to MyNotes")).toBeTruthy()
  expect(screen.getAllByText("Sign Up")[0].getAttribute("href")).toBe("/signup")
  expect(screen.queryByText("My Notes")).toBeNull()
})

test("private editor redirects guests to sign in", async () => {
  render(<MemoryRouter initialEntries={["/notes/new"]}><App /></MemoryRouter>)
  expect(await screen.findByRole("heading", { name: "Sign In" })).toBeTruthy()
  expect(screen.queryByLabelText("Title")).toBeNull()
})

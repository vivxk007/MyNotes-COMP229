const mongoose = require("mongoose");
const Note = require("../models/Note");

function validText(value) {
  return typeof value === "string" && value.trim().length > 0;
}

async function createNote(req, res) {
  const { title, content } = req.body || {};
  if (!validText(title) || !validText(content)) {
    return res.status(400).json({ message: "Title and content are required" });
  }

  const note = await Note.create({ title, content, owner: req.user.id });
  res.status(201).json(note);
}

async function listNotes(req, res) {
  const notes = await Note.find({ owner: req.user.id }).sort({ createdAt: -1 });
  res.json(notes);
}

function checkNoteId(req, res, next) {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    return res.status(400).json({ message: "Invalid note ID" });
  }

  next();
}

// Use the owner in every lookup so guessing a note ID cannot grant access.
function ownedNote(req) {
  return { _id: req.params.id, owner: req.user.id };
}

async function getNote(req, res) {
  const note = await Note.findOne(ownedNote(req));
  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  res.json(note);
}

async function updateNote(req, res) {
  const { title, content } = req.body || {};
  const changes = {};
  if (title !== undefined) changes.title = title;
  if (content !== undefined) changes.content = content;

  if (Object.keys(changes).length === 0 || !Object.values(changes).every(validText)) {
    return res.status(400).json({ message: "Provide a non-empty title or content to update" });
  }

  const note = await Note.findOneAndUpdate(ownedNote(req), changes, {
    returnDocument: "after",
    runValidators: true,
  });
  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  res.json(note);
}

async function deleteNote(req, res) {
  const note = await Note.findOneAndDelete(ownedNote(req));
  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  res.status(204).end();
}

module.exports = { createNote, listNotes, checkNoteId, getNote, updateNote, deleteNote };

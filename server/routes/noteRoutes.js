const express = require("express");
const notes = require("../controllers/noteController");
const requireAuth = require("../middleware/auth");

const router = express.Router();

router.use(requireAuth);
router.param("id", notes.checkNoteId);
router.post("/", notes.createNote);
router.get("/", notes.listNotes);
router.get("/:id", notes.getNote);
router.patch("/:id", notes.updateNote);
router.delete("/:id", notes.deleteNote);

module.exports = router;

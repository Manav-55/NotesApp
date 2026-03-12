const express = require("express");
const router = express.Router();
const notesController = require("../controller/notes.controller");
const authMiddleware = require("../middleware/auth.middleware");

router.post("/create-note" ,authMiddleware.authUser, notesController.createNotes);

router.get("/",authMiddleware.authUser, notesController.getNotesByUser);

router.put("/:id" , authMiddleware.authUser , notesController.updateNote);

router.delete("/:id" , authMiddleware.authUser , notesController.deleteNote );




module.exports = router;
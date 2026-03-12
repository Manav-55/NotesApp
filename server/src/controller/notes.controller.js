const notesModel = require("../model/note.model");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");

async function createNotes(req, res) {
  try {
    const { title, content, label } = req.body;

    const userId = req.user.id;

    const note = await notesModel.create({
      title,
      content,
      label,
      user: userId,
    });

    res.status(201).json({
      message: "note have been created successfully",
      note,
    });
  } catch (error) {
    console.error("Error creating note:", error);
    res.status(500).json({ message: "Failed to create note" });
  }
}

async function getNotesByUser(req, res) {
  try {
    const userId = req.user.id;

    const notesByUser = await notesModel.find({ user: userId });

    res.status(200).json({
      message: "Notes retrieved successfully",
      notes: notesByUser,
    });
  } catch (error) {
    console.error("Error fetching notes:", error);
    res.status(500).json({
      message: "notes retrieved  notes",
    });
  }
}



async function updateNote(req, res) {
  try {
    
    const userId = req.user.id;
    
    
    const noteId = req.params.id;
    
    
    const { title, content, label, isPinned } = req.body;
    const updatedNote = await notesModel.findOneAndUpdate(
      { 
        _id: noteId,        
        user: userId     
      },
      { 
        title, 
        content, 
        label, 
        isPinned 
      },
      { 
        returnDocument: 'after',              
        runValidators: true     
      }
    );
    if (!updatedNote) {
      return res.status(404).json({ 
        message: "Note not found or you don't have permission to update it" 
      });
    }

    // Success response
    res.status(200).json({
      message: "Note updated successfully",
      note: updatedNote,
    });

  } catch (error) {
    console.error("Error updating note:", error);
    res.status(500).json({ 
      message: "Failed to update note" 
    });
  }
}

async function deleteNote(req, res) {
  try {
    
    const userId = req.user.id;
    
    
    const noteId = req.params.id;

    
    const deletedNote = await notesModel.findOneAndDelete({
      _id: noteId,        
      user: userId        
    });

    
    if (!deletedNote) {
      return res.status(404).json({ 
        message: "Note not found or you don't have permission to delete it" 
      });
    }

    
    res.status(200).json({
      message: "Note deleted successfully",
      deletedNote: {
        _id: deletedNote._id,
        title: deletedNote.title
      }
    });

  } catch (error) {
    console.error("Error deleting note:", error);
    res.status(500).json({ 
      message: "Failed to delete note" 
    });
  }
}
module.exports = { createNotes, getNotesByUser,updateNote , deleteNote };

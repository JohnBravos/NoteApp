// ===== STEP 1: Get all HTML elements =====
const newNoteBtn = document.getElementById('newNoteBtn');
const saveNote = document.getElementById('saveNote');
const deleteNote = document.getElementById('deleteNote');
const noteList = document.getElementById('noteList');
const noteTitle = document.getElementById('noteTitle');
const noteContent = document.getElementById('noteContent');

// ===== STEP 2: Initialize variables =====
let notes = JSON.parse(localStorage.getItem('notes')) || [];
let currentNoteId = null;

// ===== STEP 3: Load notes when page loads =====
document.addEventListener('DOMContentLoaded', () => {
    displayNotes();
    if (notes.length > 0) {
        loadNote(notes[0].id);
    }
});

// ===== STEP 4: Display all notes in the sidebar =====
function displayNotes() {
    noteList.innerHTML = '';
    
    notes.forEach(note => {
        const noteItem = document.createElement('div');
        noteItem.className = 'note-item';
        if (note.id === currentNoteId) {
            noteItem.classList.add('active');
        }
        
        noteItem.innerHTML = `
            <strong>${note.title || 'Untitled'}</strong>
            <small>${note.content.substring(0, 30)}...</small>
        `;
        
        noteItem.addEventListener('click', () => loadNote(note.id));
        noteList.appendChild(noteItem);
    });
}

// ===== STEP 5: Create a new note =====
newNoteBtn.addEventListener('click', () => {
    const newNote = {
        id: Date.now(),
        title: 'New Note',
        content: '',
        date: new Date().toLocaleDateString()
    };
    
    notes.unshift(newNote);
    saveToLocalStorage();
    loadNote(newNote.id);
    displayNotes();
});

// ===== STEP 6: Load a note from the list =====
function loadNote(id) {
    const note = notes.find(n => n.id === id);
    
    if (note) {
        currentNoteId = id;
        noteTitle.value = note.title;
        noteContent.value = note.content;
        displayNotes();
    }
}

// ===== STEP 7: Save current note =====
saveNote.addEventListener('click', () => {
    const note = notes.find(n => n.id === currentNoteId);
    
    if (note) {
        note.title = noteTitle.value || 'Untitled';
        note.content = noteContent.value;
        note.date = new Date().toLocaleDateString();
        
        saveToLocalStorage();
        displayNotes();
        alert('Note saved! ✓');
    }
});

// ===== STEP 8: Delete current note =====
deleteNote.addEventListener('click', () => {
    if (currentNoteId === null) return;
    
    if (confirm('Are you sure you want to delete this note?')) {
        notes = notes.filter(n => n.id !== currentNoteId);
        saveToLocalStorage();
        
        currentNoteId = null;
        noteTitle.value = '';
        noteContent.value = '';
        
        if (notes.length > 0) {
            loadNote(notes[0].id);
        } else {
            displayNotes();
        }
    }
});

// ===== STEP 9: Auto-save on input (every 2 seconds) =====
let autoSaveTimer;

noteContent.addEventListener('input', () => {
    clearTimeout(autoSaveTimer);
    autoSaveTimer = setTimeout(() => {
        const note = notes.find(n => n.id === currentNoteId);
        if (note) {
            note.title = noteTitle.value || 'Untitled';
            note.content = noteContent.value;
            saveToLocalStorage();
        }
    }, 2000);
});

// ===== STEP 10: Save to browser storage =====
function saveToLocalStorage() {
    localStorage.setItem('notes', JSON.stringify(notes));
}

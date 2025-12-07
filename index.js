const fs = require('fs');
const path = require('path');

// Путь к файлу для хранения заметок
const notesFilePath = path.join(__dirname, 'notes.json');

// Загружаем заметки из файла
function loadNotes() {
    try {
        const data = fs.readFileSync(notesFilePath, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return [];
    }
}

// Сохраняем заметки в файл
function saveNotes(notes) {
    fs.writeFileSync(notesFilePath, JSON.stringify(notes, null, 2), 'utf8');
}

// Функция для добавления заметки
function addNote(text) {
    const notes = loadNotes();
    const id = notes.length > 0 ? Math.max(...notes.map(note => note.id)) + 1 : 1;
    const note = { id, text };
    notes.push(note);
    saveNotes(notes);
    console.log(`Note added with ID: ${id}`);
}

// Функция для удаления заметки по ID
function removeNote(id) {
    const notes = loadNotes();
    const index = notes.findIndex(note => note.id === id);
    if (index !== -1) {
        notes.splice(index, 1);
        saveNotes(notes);
        console.log(`Note with ID ${id} has been removed.`);
    } else {
        console.log(`Note with ID ${id} not found.`);
    }
}

// Функция для вывода всех заметок с их ID
function listNotes() {
    const notes = loadNotes();
    if (notes.length === 0) {
        console.log("No notes available.");
    } else {
        console.log("Here is the list of notes:");
        notes.forEach(note => {
            console.log(`${note.id} ${note.text}`);
        });
    }
}

// Обработка команд
const command = process.argv[2];

switch (command) {
    case 'add':
        const noteText = process.argv.slice(3).join(' ');
        addNote(noteText);
        break;
    case 'list':
        listNotes();
        break;
    case 'remove':
        const idToRemove = parseInt(process.argv[3].split('=')[1]);
        if (!isNaN(idToRemove)) {
            removeNote(idToRemove);
        } else {
            console.log("Invalid ID format. Use --id=<note_id>.");
        }
        break;
    default:
        console.log("Unknown command.");
}

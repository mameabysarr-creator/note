// Sélecteurs DOM
const noteForm = document.getElementById('noteForm');
const noteTitle = document.getElementById('noteTitle');
const noteContent = document.getElementById('noteContent');
const notesList = document.getElementById('notesList');
const searchInput = document.getElementById('searchInput');

// Obtenir les notes du localStorage
function getNotes() {
  return JSON.parse(localStorage.getItem('notes')) || [];
}

// Enregistrer les notes dans localStorage
function saveNotes(notes) {
  localStorage.setItem('notes', JSON.stringify(notes));
}

// Supprimer une note à un index donné
function deleteNote(index) {
  const notes = getNotes();
  notes.splice(index, 1); // Supprime 1 élément à l'index
  saveNotes(notes);
  renderNotes(notes);
}

// Afficher les notes dans la page
function renderNotes(notes) {
  notesList.innerHTML = '';

  if (notes.length === 0) {
    notesList.innerHTML = '<p class="no-notes">Aucune note trouvée.</p>';
    return;
  }

  notes.forEach((note, index) => {
    const noteEl = document.createElement('div');
    noteEl.className = 'note';

    const titleEl = document.createElement('h3');
    titleEl.textContent = note.title;

    const contentEl = document.createElement('p');
    contentEl.textContent = note.content;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.innerHTML = '🗑';
    deleteBtn.title = 'Supprimer cette note';
    deleteBtn.addEventListener('click', () => deleteNote(index));

    noteEl.appendChild(titleEl);
    noteEl.appendChild(contentEl);
    noteEl.appendChild(deleteBtn);

    notesList.appendChild(noteEl);
  });
}

// Ajouter une note
noteForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const title = noteTitle.value.trim();
  const content = noteContent.value.trim();

  if (!title || !content) return;

  const newNote = { title, content };
  const notes = getNotes();
  notes.unshift(newNote); // Ajoute au début
  saveNotes(notes);
  renderNotes(notes);

  noteForm.reset();
});

// Filtrage en temps réel
searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();
  const notes = getNotes();

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(query) ||
    note.content.toLowerCase().includes(query)
  );

  renderNotes(filteredNotes);
});

// Affichage initial
document.addEventListener('DOMContentLoaded', () => {
  renderNotes(getNotes());
});

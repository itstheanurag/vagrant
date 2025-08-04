import { useEffect, useState } from 'react';

import NotesList from './components/NotesList'
import Search from './components/Search';
import Header from './components/Header';
import { findNotes, createNoteForUser, deleteNoteById} from './utils/api';

function App() {

  const [note, setNote] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [userId, setUserId] = useState('');

  useEffect(() => {
    const storedUserId = localStorage.getItem('user_id');

    if (storedUserId) {
      setUserId(storedUserId);
    } else {
      const generatedUserId = Math.random().toString(36).substring(7);
      localStorage.setItem('user_id', generatedUserId);
      setUserId(generatedUserId);
    }


    const fetchNotes = async (userId) => {
      try {
          const userNotes = await findNotes(userId)
          setNote(userNotes);
      } catch (error) {
          throw error;
      }
  };

  fetchNotes(storedUserId);

  }, []);
 

  const addNote = async (text) => {
    const newNote = await createNoteForUser(text, userId);
    const newNotes = [...note, newNote];
    setNote(newNotes)
  }


  const deleteNote = async (id) => {
    await deleteNoteById(id);
    const newNotes = await findNotes(userId);
    setNote(newNotes);
  }


  return (
    <div className={`${darkMode && 'dark-mode'}`}>

      <div className='container'>

        <Header handleDarkMode={setDarkMode} />

        <Search handleSearchNote={setSearchText} />

        <NotesList
          notes={
            note.filter((currentNote) =>
              currentNote.text.toLowerCase().includes(searchText)
            )
          }

          handleAddNote={addNote}

          handleDeleteNote={deleteNote}
        />

      </div>

    </div>
  )
}

export default App

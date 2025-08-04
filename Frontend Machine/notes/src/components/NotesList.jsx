import Note from './Note';
import AddNote from './AddNote';

const NotesList = ({ notes, handleAddNote, handleDeleteNote }) => {

    const formatDate = (isoDate) => {
        const date = new Date(isoDate);
        const day = date.getDate();
        const month = date.getMonth() + 1; // Months are zero-based
        const year = date.getFullYear();

        return `${day}/${month}/${year}`;
    };

    return (
        <div className="notes-list">
            {
                notes.map((note) => (
                    <Note
                        key={note.id}
                        id={note.id}
                        text={note.text}
                        date={formatDate(note.createdAt)}
                        handleDeleteNote={handleDeleteNote}
                    />
                ))
            }
            <AddNote handleAddNote={handleAddNote} />
        </div>
    )
}

export default NotesList

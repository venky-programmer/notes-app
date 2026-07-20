import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";
import type { Note } from "@/types/note";

interface NoteState {
    items: Note[];
}

const initialState: NoteState = {
    items: [],
};

const notesSlice = createSlice({
    name: "notes",
    initialState,
    reducers: {
        addNote(state, action: PayloadAction<string>) {
            // TODO: push a new Note ({ id: nanoid(), text: action.payload })
            state.items.push({
                id: nanoid(),
                text: action.payload
            });
            // into state.items
        },
        updateNote(state, action: PayloadAction<{ id: string, text: string }>) {
            // TODO: find the note in state.items with matching id, update its text
            const note = state.items.find((note) => note.id === action.payload.id);
            if (note) {
                note.text = action.payload.text;
            }
        },
        deleteNote(state, action: PayloadAction<string>) {
            // TODO: remove the note with matching id from state.items
            state.items = state.items.filter((note) => note.id !== action.payload)
            // (hint: .filter())
        }
    }
})

export const { addNote, updateNote, deleteNote } = notesSlice.actions;
export default notesSlice.reducer;
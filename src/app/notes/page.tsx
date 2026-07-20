"use client";

import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { deleteNote } from "@/store/notesSlice";

export default function NotesPage() {
  const notes = useAppSelector((state) => state.notes.items);
  const dispatch = useAppDispatch();

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-2xl px-6 py-12">
        <div className="mb-10 flex items-center justify-between">
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900">
            My Notes
          </h1>

          <Link
            href="/notes/new"
            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-gray-900 hover:text-gray-900"
          >
            Add Note
          </Link>
        </div>

        {notes.length === 0 ? (
          <p className="text-gray-500">No notes yet.</p>
        ) : (
          <ul className="divide-y divide-gray-200">
            {notes.map((note) => (
              <li
                key={note.id}
                className="flex items-center justify-between py-5"
              >
                <p className="flex-1 text-gray-800">{note.text}</p>

                <div className="flex items-center gap-4">
                  <Link
                    href={`/notes/${note.id}/edit`}
                    className="text-sm text-gray-500 transition hover:text-black"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => dispatch(deleteNote(note.id))}
                    className="text-sm text-red-500 transition hover:text-red-700"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

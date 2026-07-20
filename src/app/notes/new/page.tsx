"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/store/hooks";
import { addNote } from "@/store/notesSlice";

export default function NewNotePage() {
  const [text, setText] = useState("");
  const dispatch = useAppDispatch();
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (text.trim() === "") return;
    dispatch(addNote(text));
    router.push("/notes");
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-2xl px-6 py-12">
        <h1 className="mb-10 text-3xl font-semibold tracking-tight text-gray-900">
          New Note
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write a note..."
            className="w-full border-b border-gray-300 bg-transparent px-0 py-3 text-gray-900 placeholder:text-gray-400 focus:border-black focus:outline-none"
          />

          <button
            type="submit"
            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-black hover:text-black"
          >
            Save
          </button>
        </form>
      </div>
    </div>
  );
}

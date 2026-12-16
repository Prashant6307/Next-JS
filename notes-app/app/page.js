"use client"

import { useEffect, useState } from "react";

export default function Home() {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [notes, setNotes] = useState([])
  const [editingId, setEditingId] = useState(null)





  async function submit(e) {
    e.preventDefault()
    console.log(title, content);

    if (!title || !content) {
      alert("Please fill all the fields")
      return
    }

    try {
      setIsLoading(true)
      if (editingId) {
        const res = await fetch(`/api/note/${editingId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ title, content })
        })

        if (res.ok) {
          getNotes()
          alert("Notes updated successfully")
          setTitle("")
          setContent("")
        }
      }
      else {
        const res = await fetch("/api/note", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"

          },
          body: JSON.stringify({ title, content })
        })

        if (res.ok) {
          getNotes()
          alert("Notes created successfully")
          setTitle("")
          setContent("")
        }
      }

    } catch (error) {
      console.error("Error saving note: ", error)
      alert("Error saving notes")
    }
    finally {
      setIsLoading(false)
    }

  }

  const handleEdit = async (note) => {
    setEditingId(note._id)
    setTitle(note.title)
    setContent(note.content)
  }
  const handleDelete = async (id) => {
    if (!confirm("Are you sure")) return

    try {
      const res = await fetch(`/api/note/${id}`, {
        method: "DELETE"
      })
      if (res.ok) {
        getNotes()
      }
    } catch (error) {
      console.error("Error deleting note: ", error)
      alert("Error in deleting note")
    }
  }

  const handleCancel = () => {
    setEditingId(null)
    setTitle("")
    setContent("")
  }

  async function getNotes() {

    try {
      const res = await fetch("/api/note")
      const data = await res.json()
      setNotes(data)
      console.log(data);

    }
    catch (error) {
      console.error("Error in getting notes: ", error)
    }

  }
  useEffect(() => {

    getNotes()
  }, [])
  return (
    <div className="min-h-screen border border-black rounded-md flex flex-col items-center justify-center">
      <form onSubmit={submit} className="bg-gray-900 w-[80%] px-4 py-6 rounded-xl">
        <div className="flex flex-col gap-4 mb-4 font-bold">
          <label>Title</label>
          <input
            type="text"
            placeholder="Enter title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-1 bg-gray-200 placeholder:text-black rounded-md font-bold focus:outline-blue-900 text-black"
          />
        </div>
        <div className="flex flex-col gap-4 font-bold">
          <label htmlFor="" >Content</label>
          <textarea
            type="text"
            placeholder="Enter Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full p-1 bg-gray-200 placeholder:text-black rounded-md font-bold focus:outline-blue-900 text-black"
          />
        </div>
        <div className="mt-4 flex justify-center gap-4">
          <button disabled={isLoading} onClick={submit} className="text-2xl text-black bg-amber-400 p-2 rounded-xl font-bold w-full">
            {isLoading ? "Saving..." : editingId ? "Update" : "Add Note"}
          </button>


          {editingId && (
            <button disabled={isLoading} onClick={handleCancel} className="text-2xl text-gray-300 bg-gray-700 p-2 rounded-xl font-bold hover:bg-gray-800 w-full">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {notes.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-50 text-lg">No notes yet. Create one to get started.</p>
          </div>
        ) : (notes.map((note) => (
          <div key={note._id} className="bg-gray-900 rounded-lg shadow-md p-6 border border-gray-800 mt-6">
            <h2 className="text-xl font-semibold text-yellow-400 mb-2">{note.title}</h2>
            <p className="text-sm text-gray-300 mb-4 line-clamp-3">{note.content}</p>
            <p className="text-sm text-gray-500 mb-4">{new Date(note.createdAt).toLocaleDateString()}</p>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(note)}
                className="flex-1 bg-yellow-500 text-gray-900 py-1 px-3 rounded hover:bg-yellow-600"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(note._id)}
                className="flex-1 bg-red-600 text-gray-900 py-1 px-3 rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        )))}
      </div>
    </div>
  );
}

import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import Note from '../components/Note'
import axiosInstance from '../utils/axios'
import { useRef } from 'react'

const Notebook = () => {
const titleRef = useRef()
const descRef = useRef()
  const [notes, setNotes] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    const fetchNotes = async () => {
      const response = await axiosInstance.get('/notes')
      setNotes(response.data)
    }
    fetchNotes()
  }, [notes])


  const addNote = async () => {
    const response = await axiosInstance.post('/notes', {
      title: titleRef.current.value,
      note: descRef.current.value,
    })
    setNotes([...notes, response.data])
    setIsModalOpen(false)
  }

  return (
    <div className='flex flex-col items-start justify-start gap-4  w-full min-h-screen bg-zinc-900 p-6 relative'>
      <h1 className='title text-4xl font-bold text-white'>Notebook</h1>
      <button
        onClick={() => setIsModalOpen(true)}
        className='addNote bg-zinc-800 text-white px-4 py-2 rounded-md hover:bg-zinc-700 transition-colors duration-200'
      >
        Add Note
      </button>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 backdrop-blur-sm p-4">
          <div className="bg-zinc-800 w-full max-w-md p-6 rounded-xl shadow-2xl border border-zinc-700 transform transition-all">
            <h2 className="text-2xl font-semibold text-white mb-6">Create New Note</h2>
            
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-zinc-400 text-sm font-medium ml-1">Title</label>
                <input 
                  type="text" 
                  ref={titleRef}
                  placeholder="Enter note title..." 
                  className="bg-zinc-900 text-white border border-zinc-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-zinc-400 text-sm font-medium ml-1">Description</label>
                <textarea 
                  rows="4" 
                  ref={descRef}
                  placeholder="Write your thoughts..." 
                  className="bg-zinc-900 text-white border border-zinc-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                ></textarea>
              </div>

              <div className="flex justify-end gap-3 mt-4">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-lg text-zinc-300 hover:bg-zinc-700 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button 
                  className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-lg shadow-lg shadow-blue-900/20 transition-all font-semibold"
                  onClick={()=>addNote()}
                >
                  Save Note
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="noteCon flex flex-wrap gap-4 w-full ">
        {notes.map((note,index) => (
          <Note key={index} note={note} index={index} />
        ))}
      </div>
    </div>
  )
}

export default Notebook
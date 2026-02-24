import React from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useState } from "react";
import { useRef } from "react";
import axiosInstance from "../utils/axios";
import { useEffect } from "react";

const Note = ({ note, index }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title,setTitle] = useState(note.title);
const [noteData,setNoteData] = useState(note.note);
//   useEffect(() => {
//     const getData = async () => {
//     const response = await axiosInstance.get(`/notes/${index}`);
//     setTitle(response.data.title);
//     setNoteData(response.data.note);
//     // Note: setNotes is not defined in this scope.
//   };
//   getData();
//   }, [index]);

  const updateNote = async () => {
    const response = await axiosInstance.put(`/notes/${index}`, {
      title: title,
      note: noteData,
    });
    setIsModalOpen(false);
  };

  const deleteNote = async () => {
    const response = await axiosInstance.delete(`/notes/${index}`);
    setIsModalOpen(false);
  };

  return (
    <div className="note w-60 h-60 flex flex-col items-start justify-start bg-zinc-950 text-white p-4 rounded-md cursor-pointer transition-colors duration-200">

        {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 backdrop-blur-sm p-4">
          <div className="bg-zinc-800 w-full max-w-md p-6 rounded-xl shadow-2xl border border-zinc-700 transform transition-all">
            <h2 className="text-2xl font-semibold text-white mb-6">Update Note</h2>
            
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-zinc-400 text-sm font-medium ml-1">Title</label>
                <input 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                  type="text" 
                  
                  placeholder="Enter note title..." 
                  className="bg-zinc-900 text-white border border-zinc-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-zinc-400 text-sm font-medium ml-1">Description</label>
                <textarea 
                value={noteData}
                onChange={(e) => setNoteData(e.target.value)}
                  rows="4" 
                  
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
                  onClick={()=>updateNote()}
                >
                  Update Note
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <h1 className="text-2xl font-bold">{note.title}</h1>

      <div className="w-full flex items-center justify-end gap-2 mb-2">
        <button className="bg-zinc-700 px-2 py-1 rounded-md hover:bg-zinc-600 transition-colors duration-200 cursor-pointer"  onClick={() => setIsModalOpen(true)} >
          <FaEdit />
          
        </button>
        <button className="bg-zinc-700 px-2 py-1 rounded-md hover:bg-zinc-600 transition-colors duration-200 cursor-pointer" onClick={()=>deleteNote()}>

          <FaTrash />
        </button>
      </div>

      <p className="line-clamp-6">{note.note}</p>

    </div>
  );
};

export default Note;
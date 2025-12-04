import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState("")
  const [notes, setNotes] = useState("")

  const [errors, setErrors] = useState(false)

  const [tasks, setTasks] = useState([])


  const submitHandler = (e) => {
    e.preventDefault()

    if (title.trim() === "" || notes.trim() === "") {
      setErrors(true)
      return
    } else {
      setErrors(false)
    }


    let newTasks = [...tasks]

    newTasks.push({ title, notes })

    setTasks(newTasks)

    setTitle("")
    setNotes("")

  }

  const deleteHandler = (idx) => {

    let deleteTask = [...tasks]

    deleteTask.splice(idx, 1)

    console.log(deleteTask);

    setTasks(deleteTask)


  }

  const editNote = (elem, idx) => {
    setTitle(elem.title)
    setNotes(elem.notes)


    deleteHandler(idx)
  }

  return (
    <div className='h-screen gap-3 w-full flex bg-blue-100'>

      <div className='bg-white w-1/4 h-full py-8 px-10 shadow-2xl'>
        <h1 className='text-blue-900 font-bold lg:text-4xl mb-8 text-center'>Notes App</h1>
        <h3 className='lg:bg-blue-950 lg:text-white py-1 lg:text-xl rounded px-5'><i className="ri-booklet-fill"></i> Notes</h3>
      </div>

      <div className='w-full h-screen p-2'>
        <div className='w-[76vw] rounded-2xl shadow-2xl bg-white  h-fit py-3 px-5'>

          <form className='flex flex-col gap-6 p-4'>
            <h1 className='text-3xl text-blue-900 font-semibold'>Add a Note</h1>
            <input
              onChange={(e) => { setTitle(e.target.value) }}
              value={title}
              className='outline-none placeholder:text-blue-900 placeholder:text-xl'
              type="text"
              placeholder={errors ? "Title Required to be added!!" : "Title"}
            />
            <textarea
              onChange={(e) => { setNotes(e.target.value) }}
              value={notes}
              className='outline-none'
              placeholder={errors ? "Notes Required to be added!!" : "Take a note.."}
            >
            </textarea>
            <div className='w-full flex justify-end'>
              <button onClick={(e) => { submitHandler(e) }} className='cursor-pointer bg-blue-200 p-2 rounded text-sm text-blue-800 font-bold active:scale-95' type='submit'>Add Note</button>
            </div>
          </form>

        </div>

        <div className='mt-4 p-2'>
          <h3 className='text-blue-900 text-2xl font-bold'><i className="ri-sticky-note-fill"></i> My Notes</h3>
          <p className='text-gray-500 text-[15px] py-1'>Recently Added</p>
        </div>

        <div className='w-full h-[38%] rounded-2xl px-10 flex flex-wrap gap-6 overflow-auto'>

          {tasks.map((elem, idx) => {
            return (
              <div key={idx} className='bg-white w-[20vw] h-[35vh] rounded-xl shadow-2xl py-3 px-4'>

                <div className='flex justify-between'>
                  <h2 className='text-blue-900 font-semibold text-lg'>{elem.title}</h2>
                  <div className='flex gap-1'>
                    <button
                      onClick={() => { editNote(elem, idx) }}
                      className='text-blue-700 cursor-pointer active:scale-95 text-[17px]'>
                      <i className="ri-edit-2-fill"></i>
                    </button>
                    <button
                      onClick={() => { deleteHandler(idx) }}
                      className='text-red-600 cursor-pointer active:scale-95 text-[17px]'>
                      <i className="ri-delete-bin-6-line"></i>
                    </button>
                  </div>
                </div>

                <div className='border-l-2 px-3 mt-4 flex flex-wrap border-gray-300 text-gray-500 text-[12px]'>
                  <p>{elem.notes}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default App
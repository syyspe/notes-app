const notes = [
  { id: 1, content: "next.js utilizes React Server Components", important: true },
  { id: 2, content: "next.js is built on top of React", important: true },
  {
    id: 3,
    content: "next.js supports both static and dynamic rendering",
    important: false,
  },
]

let nextId = 4

export const getNotes = () => {
  return notes
}

export const getNoteById = (id: number) => {
  const note = notes.find(value => value.id === id) || undefined
  return note
}

export const addNote = (content: string, important: boolean) => {
  notes.push({ id: nextId++, content, important })
}

export const toggleImportance = (id: number) => {
  const note = notes.find(value => value.id === id) || undefined
  console.log(id, note)
  if (note) note.important = !note.important
}
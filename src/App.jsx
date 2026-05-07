import { useState } from 'react'
import Header from './components/Header'
import AddProjectForm from './components/AddProjectForm'
import SearchBar from './components/SearchBar'
import ProjectList from './components/ProjectList'
import './App.css'

function App() {
  const [projects, setProjects] = useState([
  { id: 1, title: 'File 1', desc: 'Description 1', date: Date.now() },
  { id: 2, title: 'File 2', desc: 'Description 2', date: Date.now() },
  { id: 3, title: 'File 3', desc: 'Description 3', date: Date.now() },
])

  const [search, setSearch] = useState('')

  function onAdd(title, description) {
  const newProject = {
    id: Date.now(),
    title,
    desc: description,
    date: Date.now(),
  }
  setProjects([...projects, newProject])
}

  function onDelete(id) {
    setProjects(projects.filter(p => p.id !== id))
  }

  return (
    <div className="main-grid">
      <Header />
      <AddProjectForm onAdd={onAdd} />
      <SearchBar search={search} setSearch={setSearch} />
      <ProjectList
        projects={projects}
        query={search}
        onDelete={onDelete}
      />
    </div>
  )
}

export default App
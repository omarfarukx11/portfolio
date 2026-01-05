import projectsData from '../data/projects.json'

// Get all projects
export const getAllProjects = () => {
  return projectsData.projects
}

// Get a single project by ID
export const getProjectById = (projectId) => {
  return projectsData.projects.find(project => project.id === projectId)
}

// Loader function for React Router
export const projectLoader = ({ params }) => {
  const project = getProjectById(params.projectId)
  if (!project) {
    throw new Response("Project not found", { status: 404 })
  }
  return project
}

// Loader function for all projects
export const projectsLoader = () => {
  return getAllProjects()
}
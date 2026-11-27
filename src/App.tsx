import { projectPath, projects } from './data/projects'
import ProjectPage from './pages/ProjectPage'
import { Route, Routes } from 'react-router-dom'
import { domAnimation, LazyMotion } from 'motion/react'
import SiteLayout from './layouts/SiteLayout'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Portfolio from './pages/Portfolio'
import ElegantInterior from './pages/ElegantInterior'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import { pages } from './data/site'

const screens = [Home, About, Services, Portfolio, ElegantInterior, Contact]

export default function App() {
  return (
    <LazyMotion features={domAnimation}>
      <Routes>
        <Route element={<SiteLayout />}>
          {pages.map(({ path }, index) => {
            const Screen = screens[index]
            return <Route key={path} path={path} element={<Screen />} />
          })}
          {projects.map((project) => (
            <Route
              key={project.id}
              path={projectPath(project)}
              element={<ProjectPage project={project} />}
            />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </LazyMotion>
  )
}

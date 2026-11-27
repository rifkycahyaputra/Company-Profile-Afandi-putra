import { projectPath, projects } from './data/projects'
export { demoPortfolioEnabled } from './config/portfolio'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { notFound, pages } from './data/site'
import { company } from './config/company'
import { getSeo, organization } from './utils/seo'

export const paths = [
  ...pages.map(({ path }) => path),
  ...projects.map(projectPath),
  notFound.path,
]
export const origin = company.siteUrl
export { getSeo, organization }

export function render(path: string) {
  return renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
  )
}

import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export { games } from './games.js'
export const render = (page) => renderToString(<App page={page} />)

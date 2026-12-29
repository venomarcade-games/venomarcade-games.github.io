import { hydrateRoot, createRoot } from 'react-dom/client'
import '@fontsource-variable/figtree/wght.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = <App page={root.dataset.page} />
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)

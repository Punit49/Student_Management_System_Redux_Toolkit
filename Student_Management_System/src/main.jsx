import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { Provider } from 'react-redux'
import Header from './components/Header.jsx'
import { store } from './redux/Store.js'
import "./index.css"

createRoot(document.getElementById('root')).render(
    <Provider store={store} >
      <App />
    </Provider>
)

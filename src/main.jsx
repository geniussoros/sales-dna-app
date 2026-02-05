import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx' // 確保這裡引入的是 App
import './index.css' // 確保這裡有引入 index.css (Tailwind 才會生效)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
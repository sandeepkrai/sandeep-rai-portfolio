import React from 'react'
import ReactDOM from 'react-dom/client'

const pages = {
  wifey: () => import('./WifeyPage'),
  invitation: () => import('./invitation/Shivoham'),
  upsi: () => import('./upsi/StudyDesk'),
}
const route = /^\/(wifey|invitation|upsi)(?:\/|\/index\.html)?$/.exec(window.location.pathname)
const Page = React.lazy(route ? pages[route[1]] : () => import('./ImmersiveApp'))

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <React.Suspense fallback={null}>
      <Page />
    </React.Suspense>
  </React.StrictMode>,
)
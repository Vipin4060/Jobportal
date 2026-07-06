import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Toaster } from './components/ui/sonner'
import { Provider } from 'react-redux'
import store,{ persistor } from './redux/store';
import {persistStore} from 'redux-persist'
import {PersistGate} from 'redux-persist/integration/react'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
       <App />
      </PersistGate>
    </Provider>
    <Toaster/>
  </React.StrictMode>
)


// import React from 'react'
// import ReactDOM from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

// import { Provider } from 'react-redux'
// import store, { persistor } from './redux/store'

// import { PersistGate } from 'redux-persist/integration/react'
// import { Toaster } from './components/ui/sonner'

// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <Provider store={store}>
//       <PersistGate loading={null} persistor={persistor}>
//         <App />
//       </PersistGate>
//     </Provider>

//     <Toaster />
//   </React.StrictMode>

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Layout from './Layout'
import Home from './compnents/Home/Home.jsx'
import About from './compnents/About/About.jsx'
import Contact from './compnents/Contact/Contact.jsx'
import User from './compnents/User/User.jsx'
import Github, { githubInfoLoader } from './compnents/Github/Github.jsx'

const router = createBrowserRouter( [
  {
    path: "/",
    element: <Layout/>,
    children: [
      {
        path: "",
        element: <Home />
      },
      {
        path: "about",
        element: <About />
      },
      {
        path:"contact",
        element: <Contact />
      },
      {
        path: "user/:userid",
        element: <User/>
      },
      {
        loader: {githubInfoLoader},
        path: "github",
        element: <Github/>
      }

    ]
  }
])

// const router = createBrowserRouter([
//   createRoutesFromElements(
//     <Route path='/' element={<Layout/>}>
//       <Route path='' element={<Home/>}/>
//       <Route path='about' element={<About/>}/>
//       <Route path='contact' element={<Co/>}/>
//     </Route>
//   )
// ])


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

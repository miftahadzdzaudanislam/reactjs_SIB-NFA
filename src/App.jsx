import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import Home from './Pages/Home'
import Books from './Pages/Books'
import Layout from './Layout'
import Login from './Pages/auth/Login'
import Register from './Pages/auth/Register'
import MyTeam from './Pages/MyTeam'
import ContactUs from './Pages/ContactUs'

function App() {
  return (
    <>
      <BrowserRouter>
        <div className="container">
          <Layout>
            <Routes>
              <Route index element={<Home />} />
              <Route path="/books" element={<Books />} />
              <Route path="/team" element={<MyTeam />} />
              <Route path="/contact" element={ <ContactUs />} />

              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="*" element={<h1 className='pt-5 mt-5'>404 Not Found</h1>} />
            </Routes>
          </Layout>
        </div>
      </BrowserRouter>
    </>
  )
}

export default App

import React from 'react'
import Navbar from './components/Navbar'
import { BrowserRouter as Router , Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Home from './pages/Home'
import Expenses from './pages/Expenses'
import Income from './pages/Income'
import Budgets from './pages/Budgets'
import Goals from './pages/Goals'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import NotFound from './pages/NotFound'
import Statistics from './pages/Statistics'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Profile from './pages/Profile'
import ScrollToTop from './ScrollToTop'
import About from './pages/About'
import PrivacyPolicy from './pages/PrivacyPolicy'


function App() {
 

  return (
    <div>
      <Router>
        <ScrollToTop/>
      <Navbar/>
      <div className='mb-13'>

      </div>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/expenses' element={<Expenses/>}/>
        <Route path='/income' element={<Income/>}/>
        <Route path='/budget' element={<Budgets/>}/>
        <Route path='/goals' element={<Goals/>}/>
        <Route path='/reports' element={<Reports/>}/>
        <Route path='/settings' element={<Settings/>}/>
        <Route 
        path="*"
        element={<NotFound />}
        />
        <Route 
        path="/statistics"
        element={<Statistics />}
        />
        <Route 
        path="/signup"
        element={<Signup />}
        />
        <Route 
        path="/login"
        element={<Login />}
        />
        <Route 
        path="/profile"
        element={<Profile />}
        />
        <Route 
        path="/about"
        element={<About />}
        />
        <Route 
        path="/privacy-policy"
        element={<PrivacyPolicy />}
        />
      </Routes>
    </Router>
    </div>
  )
}

export default App

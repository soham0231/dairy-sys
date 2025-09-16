import { Routes, Route } from 'react-router-dom'
import './App.css'
import Layout from './components/layout'
import Dashboard from './pages/dashbord'
import Herd from './pages/herd'
import Production from './pages/production'
import Customers from './pages/customer'
import Billing from './pages/billing'
import Settings from './pages/setting'
import Profile from './pages/profile'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/herd" element={<Herd />} />
        <Route path="/production" element={<Production />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/billing" element={<Billing />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Layout>
  )
}

export default App

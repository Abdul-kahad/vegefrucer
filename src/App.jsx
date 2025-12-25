import './App.css'
import Layout from './hoc/Layout/Layout'
import Hero from './components/Hero/Hero'
import FoodItems from './container/FoodItems/FoodItems'
import CheckOut from './components/CheackOut/CheackOut'
import Orders from './components/Orders/Orders'
import ScrollToTop from './components/ScrollToTop/ScrollToTop'
import { Route, Routes } from 'react-router-dom'

function App() {
  return (
    <Layout>
      <ScrollToTop />
      <Routes>
        <Route path='/' element={<> <Hero /> <FoodItems /> </>} />
        <Route path='/checkout' element={<CheckOut />} />
        <Route path='/orders' element={<Orders />} />
      </Routes>
    </Layout>
  )
}

export default App
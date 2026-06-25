import { ProductList } from './pages/ProductList'
import { Navbar } from './components/Navbar'
import { ProductDetail } from './pages/ProductDetail'
import { Cart } from './pages/Cart'
import { CheckOut } from './pages/CheckOut'
import { Footer } from './components/Footer'
import './App.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import { ErrorPage } from './pages/ErrorPage'
import { ScrollToTop } from './components/ScrollToTop'
import { AppLayout } from './appLayout/AppLayout'
import { Bounce, ToastContainer, toast } from 'react-toastify';
function App() {

  return (
    <>
      <Router>
        <ToastContainer
          position="top-right"
          autoClose={1500}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
          transition={Bounce}
        />
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<ProductList />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<CheckOut />} />
          </Route>
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </Router>
    </>
  )
}

export default App

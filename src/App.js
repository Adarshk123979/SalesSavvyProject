import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Welcome from './Pages/Welcome' 
import Signup from './Pages/Signup' 
import Signin from './Pages/Signin' 
import Admin from './Pages/Admin';
import Customer from './Pages/Customer';
import Addproduct from './Pages/Addproduct';
import Updateproduct from './Pages/Updateproduct';
import ViewCart from './Pages/ViewCart';
import './styles.css';

function App() {
  return (
    <BrowserRouter>
        <Routes>
            <Route path='/' element = {<Welcome />} />
            <Route path='/sign_up_page' element = {<Signup />} />
            <Route path='/sign_in_page' element = {<Signin />} />
            <Route path='/admin_page' element = {<Admin />} />
            <Route path='/customer_page' element = {<Customer />} />
            <Route path='/add_prod_page' element = {<Addproduct />} />
            <Route path='/update_prod_page' element = {<Updateproduct />} />
              <Route path='/view_cart_page' element={<ViewCart />} />
        </Routes>
    </BrowserRouter>
  );
}

export default App;
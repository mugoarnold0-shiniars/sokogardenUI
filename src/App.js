
import './App.css';
import { BrowserRouter as Router,Routes,Route,Link } from 'react-router-dom';
import Home from './components/Home';
import Addproduct from './components/Addproduct';
import Signin from './components/Signin';
import Signup from './components/Signup';
import Notfound from './components/Notfound';
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.min.js"

import Mpesapayment from './components/Mpesapayment';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Aboutus from './components/Aboutus';

function App() {
  return (
   <Router>
     <div className="App">
      <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/addproduct" element={<Addproduct/>}/>
      <Route path="/signin" element={<Signin/>}/>
      <Route path="/signup" element={<Signup/>}/>
      <Route path='/mpesapayment' element={<Mpesapayment/>} />
      
      <Route path="/aboutus"element={<Aboutus/>} />

      <Route path="*" element={<Notfound/>}/>

    </Routes>
    <Footer/>
    
    
    </div>

   </Router>
  );
}

export default App;

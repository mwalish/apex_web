import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import GetProducts from './components/GetProducts';
import AddProducts from './components/AddProducts';
import Mpesa from './components/Mpesa';
import AboutUs from './components/AboutUs';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Carousel from './components/Carousel';
import Footer from './components/Footer';


function App() {
  return (
    <Router>
    <div className="App ">
      <header className="App-header">
        {/* <img src="/img/Apex.jpeg" style={{
          width: '80vw',
          height: '20Vh',
          objectFit: 'cover'
        }} /> */}
      </header>
    <div>
      {Carousel}
      {Footer}
    </div>
      <nav >
        <Link to='/signin' className='btn   text-danger p-2 m-3'>SignIn</Link>
        <Link to='/signup' className='btn  text-danger  p-2 m-3'>SignUp</Link>
        <Link to='/' className='btn  text-danger p-2 m-3' >GetProducts</Link>
         <Link to='/addproducts' className='btn text-danger p-2 m-3' >Addproducts</Link>
                  <Link to='/aboutus' className='btn  text-danger p-2 m-3' >AboutUs</Link>

          
           
        


      </nav>

      <Routes>
      <Route path='/signin' element={<SignIn/>}/>
      <Route path='/signup' element={<SignUp/>}/>
      <Route path='/' element={<GetProducts/>}/>
      <Route path='/addproducts' element={<AddProducts/>}/>
      <Route path='/aboutus' element={<AboutUs/>}/>
      <Route path='/mpesa' element={<Mpesa/>}/>

      </Routes>


    </div>
      </Router>
  );

}

export default App;

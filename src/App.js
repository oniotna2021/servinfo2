import logo from './uc.jpg';
import './App.css';
import { Routes, Route, BrowserRouter } from "react-router-dom";

import Home3 from "./componentes/static/home.jsx";
import Home3ES from "./componentes/static/homeES.jsx";
import NotFound from './componentes/static/notFound.jsx';
import NotFoundES from './componentes/static/notFoundES.jsx';

function App() {
  return (
    <div className="App">
     
      <BrowserRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}>
        <Routes>
          
          {/* RUTAS ESTATICAS INGLES */}

          <Route path='*' element={<NotFound />}></Route>
          <Route exact path="/" element={<Home3 />} />
   
          {/* RUTAS ESTATICAS ESPAÑOL */}
          <Route exact path="/es" element={<Home3ES />} />
      
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

import { Link,Routes,Router,Route,BrowserRouter } from "react-router-dom";
import './App.css'
import Header from "./components/Header";
import Home from "./components/Home";
import Inscription from "./components/Inscription";
import Login from "./components/Login";
import Utilisateur from "./components/Utilisateur";
function App() {

  return (
    <div  className=' w-full h-full p-0 m-0'>
      <BrowserRouter>
        <Header logo={'Streaming Site'}/>
          <Routes>
            <Route path="/home" element={<Home/>}></Route>
            <Route path="/login" element={<Login/>}></Route>
            <Route path="/inscription" element={<Inscription/>}></Route>
            <Route path="/utilisateur" element={<Utilisateur/>}></Route>
          </Routes>
        </BrowserRouter>
    </div>
  )
}

export default App

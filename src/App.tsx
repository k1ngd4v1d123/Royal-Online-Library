import {Routes, Route} from 'react-router-dom'
import Home from './pages/home.tsx'
//import About from "./pages/About";
import Login from './pages/login.tsx'
import Library from './pages/library.tsx'
import Dashboard from './pages/dashboard.tsx'
// import BookDetails from './pages/bookDetails.tsx'
// import Payment from './pages/payment.tsx'
import ProtectedRoute from "./ProtectedRoute.tsx";
import './App.css'

function App() {
  return(
    <Routes>
      <Route path ="/" element = {<Home/>}/>
      {/* <Route path="/About" element = {<About/>}/> */}
      <Route path ="/Login" element = {<Login/>}/>
      <Route path ="/Library" element = {
        <ProtectedRoute allowedRoles={["user", "author"]}>
          <Library/>
        </ProtectedRoute>}/>
      <Route path ="/Dashboard" element = {
        <ProtectedRoute allowedRoles={["author"]}>
          <Dashboard/>
      </ProtectedRoute>}/>
      {/* 
      <Route path ="/BookDetails" element = {<BookDetails/>}/>
      <Route path ="/Payment" element = {<Payment/>}/> */}
    </Routes>
  );
}

export default App

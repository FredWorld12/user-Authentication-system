import { Routes, Route } from "react-router-dom";
 import  Logina from './Login';
import  Login from './Login'
import SignupForm from "./SignupForm"
import Register from './Register'
import './App.css'
import { useState } from "react";

function App(){

const [currentPage,setCurrentPage]=useState('login')

const switchToRegister=()=>setCurrentPage('register')
const switchToLogin=()=>setCurrentPage('login')
const switchSignupForm=()=>setCurrentPage('signup')

return(
  <>
  {currentPage==='login' && (<Login onSwitchToRegister={switchToRegister}/>
)}

{currentPage==='register' && (<Register onSwitchToLogin={switchToLogin}/>
)}S
{currentPage==='signup' && (<ignupForm onSwitchToLogin={switchToLogin}/>
)}
  </>
  

)



}
export default App
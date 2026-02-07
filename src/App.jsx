import { useState } from 'react'
import Navbar from './components/Navbar'
import './App.css'






function App() {
  const [form, setform] = useState({ email: "", password: "" })

  const changeValue = (e) => {
    setform({...form , [e.target.name]:e.target.value})
  }
{}
  return (
    <>

      <Navbar />

      <div className="cont">
        <div className="box">
          <h1>Please Enter Your Credetial </h1>
          <input type="text" name='email' value={form.email} onChange={changeValue} placeholder='Enter Your email'/>
          <input type="password" name='password' value={form.password} onChange={changeValue} placeholder='Enter Your Password' />
          <button>Sign in</button>
        </div>
      </div>
    </>
  )
}

export default App

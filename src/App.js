import React from 'react'
import SignUp from './components/SignUp.jsx';
import Login from './components/Login.jsx';
const App = () => {
  return (
    <div className="main-auth-container">
      <SignUp />
      <Login />
    </div>
  )
}

export default App
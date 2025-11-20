import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserCard from "./components/UserCard";

function App() {
  return (
    <div>
      <UserCard name="Someone" age={20} />
      <UserCard /> {/* Will use default props */}
    </div>
  )
}

export default App;

import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState('');
  const [debounced, setDebounced] = useState('');
  const [users, setUsers] = useState([]);

  async function getUsers(username) {
    const query = !username ? '' : `?username=${username}`;
    const res = await fetch('https://jsonplaceholder.typicode.com/users' + query);
    const data = await res.json();
    console.log(data);
    setUsers(data);  
  }

  useEffect(() => {
    getUsers(debounced);
  }, [debounced]);

  return (
    <>
      <input type="text" 
        value={name} 
        onChange={e => setName(e.currentTarget.value)}
      ></input>
      <ul>
        {users.map(u => <li key={u.id}>{u.name}</li>)}
      </ul>
    </>
  )
}

export default App

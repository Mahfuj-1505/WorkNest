import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
    const [count, setCount] = useState(0)
    const [message, setMessage] = useState("");

    useEffect(() => {
        fetch("http://127.0.0.1:8000/api/test")
            .then((res) => res.json())
            .then((data) => {
                setMessage(data.message);
            })
            .catch((err) => {
                console.error("Error connecting to backend:", err);
            });
    }, []);

    return (
        <>
            <div style={{ padding: "2rem", fontSize: "1.5rem" }}>
                <h1>FARM Stack Connection Test</h1>
                <p>{message || "Connecting to backend..."}</p>
            </div>
        </>
    )
}

export default App

import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ShowUsers from './components/ShowUsers'

function App() {
    // const [count, setCount] = useState(0)
    // const [message, setMessage] = useState("");

    // useEffect(() => {
    //     fetch("http://127.0.0.1:8000/api/test")
    //         .then((res) => res.json())
    //         .then((data) => {
    //             setMessage(data.message);
    //         })
    //         .catch((err) => {
    //             console.error("Error connecting to backend:", err);
    //         });
    // }, []);

    return (
        <>
            <ShowUsers/>
        </>
    )
}

export default App

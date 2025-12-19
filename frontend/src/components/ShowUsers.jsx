import React, { useEffect, useState } from 'react';
import './ShowUsers.css';

const ShowUsers = () => {
    const [users, setUsers] = useState([]);
    const [show, setShow] = useState(false);

    useEffect(() => {
        if (!show) return;

        console.log("Users loaded");

        fetch("http://127.0.0.1:8000/users")
            .then((response) => response.json())
            .then((data) => {
                setUsers(data);
            })
            .catch((err) => {
                console.log("Error loading users.", err);
            });
    }, [show]);

    return (
        <>
            <button onClick={() => setShow(true)}>Show Users</button>

            <div id="users">
                {users.map((user, index) => (
                    <div key={index} className="user">
                        {user.username}
                    </div>
                ))}
            </div>
        </>
    );
};

export default ShowUsers;

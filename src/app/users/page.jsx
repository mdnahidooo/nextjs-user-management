import React from 'react';

const UsersPage = async () => {
    const res = await fetch("http://localhost:8000/users");
    const users = await res.json();
    console.log(users, " from users sever");

    return (
        <div className='w-10/12 mx-auto my-10'>
            <h2>Users: {users.length}</h2>
            <div className='grid grid-cols-3'>
                {
                    users.map((user) => <div key={user.id} className='border-2 m-4 bg-purple-300 text-black rounded-xl p-2 shadow-2xl shadow-accent'>
                        <h2>{user.name}</h2>
                        <p>{user.email}</p>
                    </div>)
                }
            </div>
        </div>
    );
};

export default UsersPage;


const UsersPage = async() => {
    const res = await fetch('http://localhost:8000/users')
    const users = await res.json()
    console.log(users.length)
    return (
        <div className="container mx-auto p-20">
            <h2>Users: {users.length}</h2>

            <div className="grid grid-cols-3 gap-3 p-10">
                {
                    !users? "No users found":
                    users?.map(user => <ul key={user.id} className="card p-5">
                        <li>{user.name}</li>
                        <li>{user.email}</li>
                    </ul>)
                }
            </div>
        </div>
    );
};

export default UsersPage;
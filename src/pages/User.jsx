import { useState, useEffect } from 'react'
import AddUserForm from '../components/users/AddUserForm'
import EditUserForm from '../components/users/EditUserForm'
import UserList from '../components/users/UserList'

function User() {
    const [users, setUsers] = useState([])
    const [editUser, setEditUser] = useState(null)

    const getUsers = () => {
        fetch('http://localhost:3000/users')
            .then(response => response.json())
            .then(data => setUsers(data))
            .catch(error => console.error('Failed to load users:', error))
    }



    useEffect(() => {
        getUsers()
    }, [])

    const updateUser = (name, email) => {
        fetch(`http://localhost:3000/users/${editUser.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email })
        })
            .then(() => {
                getUsers();
                setEditUser(null);
            })
            .catch(error => console.error('Failed:', error))
    }


    const deleteUser = (id) => {
        fetch(`http://localhost:3000/users/${id}`, {
            method: 'DELETE'
        })
            .then(() => getUsers())
            .catch(error => console.error('Failed to delete user:', error))
    }


    return (
        <div className="container">
            {!editUser && (
                <AddUserForm getUsers={getUsers} />
            )}
            {editUser && (
                <EditUserForm user={editUser} onUpdate={updateUser} onCancel={() => setEditUser(null)} />
            )}
            <UserList users={users} onEdit={setEditUser} onDelete={deleteUser} />
        </div>
    )
}

export default User

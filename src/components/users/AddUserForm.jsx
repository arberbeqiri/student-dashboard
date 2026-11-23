import { useState } from 'react'

function AddUserForm({ getUsers }) {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')

    const addUser = () => {
        if (!name.trim() || !email.trim()) {
            alert('Please enter a name and email')
            return
        }

        fetch('http://localhost:3000/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name: name.trim(), email: email.trim() })
        })
            .then(response => response.json())
            .then(() => {
                getUsers()
                setName('')
                setEmail('')
            })
            .catch(error => console.error('Failed to add user:', error))
    }

    return (
        <div className="form-card">
            <h2>Add new User</h2>
            <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button style={{ backgroundColor: 'green' }} onClick={addUser}>Add User</button>
        </div>
    )
}

export default AddUserForm

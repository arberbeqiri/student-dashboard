import { useState } from 'react'
import Button from '../common/Button'

function EditUserForm({ user, onUpdate, onCancel }) {
    const [name, setName] = useState(user.name)
    const [email, setEmail] = useState(user.email)


    return (
        <div className="form-card">
            <h2>Edit User</h2>
            <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <Button text="Update User" color="blue" onClick={() => onUpdate(name, email)} />
            <Button text="Cancel" color="red" onClick={onCancel} />
        </div>

    )
}

export default EditUserForm

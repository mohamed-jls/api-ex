import { useEffect, useState } from "react"
import UserCrad from "./UserCrad"

const UserList = () => {

    const [users, setUsers] = useState([])

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(res => res.json())
            .then(data => setUsers(data))
            .catch(err => console.error(err))
    }, [])

    return (
        <div className="flex flex-wrap gap-5 content-start">
            {users.map(user => (
                <UserCrad user={user} key={user.id} />
            ))}
        </div>
    )
}

export default UserList
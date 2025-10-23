
const UserCrad = ({user}) => {
  return (
    <div className="flex flex-col gap-2 p-3 border border-gray-700 border-r-2 ">
        <p className="text-2xl text-gray-800">{user.name}</p>
        <p className="text-xl text-gray-600">{user.email}</p>
        <p className="text-xl text-gray-600">{user.phone}</p>
        <p className="text-xl text-gray-600">{user.address.city}</p>
    </div>
  )
}

export default UserCrad
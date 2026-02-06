import { useContext } from "react"
import { UserContext } from "../../Service/creatContext";

export function Home() {
    const users = useContext(UserContext);
    if(users==null)return <h1>error</h1>
  return (
    <div className=" w-full bg-amber-300">
      {users.user?.map(user=><h1 className="text-6xl text-white">{user.name} <span>{user.phoneNumber}</span></h1>)}
    </div>
  )
}
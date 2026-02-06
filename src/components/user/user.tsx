import { useParams } from "react-router-dom"
import { useUser } from "../../hooks/useUsers"
import { IsLoding } from "../home/isLoding"

export function UserPage() {
    const {id}=useParams()
    const {data,isLoading,error}=useUser(id!)
    if(isLoading)return <IsLoding/>
    if(error)return <h1 className="grid place-items-center text-6xl">error</h1>
  return (
    <div className="h-screen w-full grid place-items-center text-6xl">
      {data?.name}
    </div>
  )
}
import { useContext } from "react"
import { UserContext, type User } from "../../Service/creatContext";
import { useForm } from "react-hook-form";
import { useCreateUser } from "../../hooks/useCreateUser";
import { IsLoding } from "./isLoding";
import { useNavigate } from "react-router-dom";


export function Home() {
    const users = useContext(UserContext);
    const{handleSubmit,register,reset}=useForm<User>()
    const {mutate,isError,isPending}=useCreateUser()
    const submit=(data:User)=>{
      mutate(data)
      reset()
    }
    const navigate = useNavigate();
    console.log(isPending);
    if(users==null||isError)return <h1>error</h1>
    if(isPending)return<IsLoding/>
  return (
    <div className=" w-full bg-pink-500 flex flex-col items-center">
      {users.user?.map((user) => (
        <h1
          className="text-6xl text-white"
          onClick={() => navigate(`/user/${user.id}`)}
        >
          {user.name} <span>{user.phoneNumber}</span>
        </h1>
      ))}
      <form
        onSubmit={handleSubmit(submit)}
        className=" flex flex-col items-center *:p-5 p-5 *:bg-white gap-4"
      >
        <input type="text" {...register("name")} />
        <input type="text" {...register("phoneNumber")} />
        <button type="submit">submit</button>
      </form>
    </div>
  );
}
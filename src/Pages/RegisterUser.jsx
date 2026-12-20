import { useForm } from "react-hook-form"
const RegisterUser = () => {
  return (
    <div>
      <label htmlFor="userName">Enter Your Name</label>
      <input type="text" id="userName" placeholder="Enter your Name" {...register("firstName")}  />
    </div>
  )
}
export default RegisterUser

import { Input } from "@heroui/react";
import { ListBox, Select } from "@heroui/react";
import { Button } from "@heroui/react";
import { useForm, Controller } from "react-hook-form";
import { useContext, useState } from "react";
import z from "zod";
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { useNavigate } from "react-router";
import { UserContext } from "../../Context/UserContext";
import toast from "react-hot-toast";

export default function Login() {


  let { Userlogin, Setuserlogin } = useContext(UserContext);
  let navigate = useNavigate();

  let [isLoading, setIsLoading] = useState(false);
  let [error, setError] = useState("");

  let schema = z.object({
   
    
    email: z.string().email("Invalid email address"),
   
    
    password: z.string().regex(/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, "Password must be at least 8 characters long and include at least one uppercase letter, one number, and one special character"),
   
  })
   

  let form = useForm({
    defaultValues: {
   
      email: "",
     
     
      password: "",
     
    },
    resolver: zodResolver(schema)
  });
  let { register, handleSubmit, formState } = form;

  function reg(value) {
    setIsLoading(true);
    axios.post("https://route-posts.routemisr.com/users/signin", value)
      .then((res) => {
        // console.log(res.data.data);
        Setuserlogin(res.data.data.token);
        localStorage.setItem("token", res.data.data.token);
          navigate("/");
         
      })
      .catch((err) => {
        console.log(err);
        setError(err.response.data.message);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }

  return (
    <div className="w-full max-w-lg mx-auto rounded p-6 sm:p-10 md:p-20">
      <h1 className="text-2xl font-bold text-blue-400 text-center mb-10">Login</h1>
     
      <form onSubmit={handleSubmit(reg)}>
       

   

        <Input {...register("email")} aria-label="Email" type="email" className="w-full my-3" placeholder="Enter your email" />
        {formState.errors.email && formState.touchedFields.email ? <p className="text-red-600">{formState.errors.email.message}</p> : ""}


       

        <Input {...register("password")} aria-label="Password" className="w-full my-3" type="password" placeholder="Enter your password" />
        {formState.errors.password && formState.touchedFields.password ? <p className="text-red-600">{formState.errors.password.message}</p> : ""}


        
        <Button
          type="submit"
          className="my-4 text-white block mx-auto"
          isDisabled={isLoading}
        >
          {isLoading ? "Loading..." : "Register"}
        </Button>
      </form>
    </div>
  );
}
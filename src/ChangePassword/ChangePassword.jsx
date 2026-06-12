import { Input } from "@heroui/react";
import { Button } from "@heroui/react";
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from '@hookform/resolvers/zod';
import axios from "axios";
import toast from "react-hot-toast";

let schema = z.object({
  password: z.string().regex(/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, "Password must be at least 8 characters long and include at least one uppercase letter, one number, and one special character"),
  newPassword: z.string().regex(/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, "Password must be at least 8 characters long and include at least one uppercase letter, one number, and one special character"),
})

export default function ChangePassword() {

  let form = useForm({
    defaultValues: {
      password: "",
      newPassword: "",
    },
    resolver: zodResolver(schema)
  });

  let { register, handleSubmit, formState } = form;

function changeps(value) {
  return axios.patch("https://route-posts.routemisr.com/users/change-password", value, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  }).then((res) => {
    console.log(res?.data?.message);
    if(res?.data?.message){
        toast.success("password changed successfully")
        form.reset()
    }

  }).catch((err) => {
    console.log(err);
  });
}

  return (
    <div className="w-full max-w-lg mx-auto rounded p-6 sm:p-10 md:p-20">
      <h1 className="text-2xl font-bold text-blue-400 text-center mb-10">Login</h1>

      <form onSubmit={handleSubmit(changeps)}>

        <Input {...register("password")} aria-label="Password" type="password" className="w-full my-3" placeholder="Enter your password" />
        {formState.errors.password && formState.touchedFields.password ? <p className="text-red-600">{formState.errors.password.message}</p> : ""}

        <Input {...register("newPassword")} aria-label="Password" className="w-full my-3" type="password" placeholder="Enter your newpassword" />
        {formState.errors.newPassword && formState.touchedFields.newPassword ? <p className="text-red-600">{formState.errors.newPassword.message}</p> : ""}

        <Button
          type="submit"
          className="my-4 text-white block mx-auto"
        >
          change password 
        </Button>
      </form>
    </div>
  );
}
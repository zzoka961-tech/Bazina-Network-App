import { Input } from "@heroui/react";
import { ListBox, Select } from "@heroui/react";
import { Button } from "@heroui/react";
import { useForm, Controller } from "react-hook-form";
import { useState } from "react";
import z from "zod";
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { useNavigate } from "react-router";

export default function Register() {
  let navigate = useNavigate();

  let [isLoading, setIsLoading] = useState(false);
  let [error, setError] = useState("");

  let schema = z.object({
    name: z.string().min(1, "Name is required"),
    username: z.string().min(1, "Username is required"),
    email: z.string().email("Invalid email address"),
    dateOfBirth: z.string().refine((date) => {
      let userdate = new Date(date);
      let today = new Date();
      today.setHours(0, 0, 0, 0);
      return userdate < today;
    }, "Date of Birth must be in the past"),
    gender: z.enum(["male", "female"]),
    password: z.string().regex(/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, "Password must be at least 8 characters long and include at least one uppercase letter, one number, and one special character"),
    rePassword: z.string()
  }).refine((data) => {
    return data.password === data.rePassword;
  }, {
    message: "Passwords don't match",
    path: ["rePassword"]
  });

  let form = useForm({
    defaultValues: {
      name: "",
      username: "",
      email: "",
      dateOfBirth: "",
      gender: "",
      password: "",
      rePassword: ""
    },
    resolver: zodResolver(schema)
  });
  let { register, handleSubmit, control, formState } = form;

  function reg(value) {
    setIsLoading(true);
    axios.post("https://route-posts.routemisr.com/users/signup", value)
      .then((res) => {
        console.log(res.data.message);
          navigate("/login");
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
      <h1 className="text-2xl font-bold text-blue-400 text-center mb-10">Register</h1>
      {error && <p className="text-red-600">{error}</p>}
      <form onSubmit={handleSubmit(reg)}>
        <Input {...register("name")} aria-label="Name" type="text" className="w-full my-3" placeholder="Enter your name" />
        {formState.errors.name && formState.touchedFields.name ? <p className="text-red-600">{formState.errors.name.message}</p> : ""}

        <Input {...register("username")} aria-label="Username" type="text" className="w-full my-3" placeholder="Enter your username" />
        {formState.errors.username && formState.touchedFields.username ? <p className="text-red-600">{formState.errors.username.message}</p> : ""}

        <Input {...register("email")} aria-label="Email" type="email" className="w-full my-3" placeholder="Enter your email" />
        {formState.errors.email && formState.touchedFields.email ? <p className="text-red-600">{formState.errors.email.message}</p> : ""}

        <Input {...register("dateOfBirth")} aria-label="Date of Birth" type="date" className="w-full my-3" />
        {formState.errors.dateOfBirth && formState.touchedFields.dateOfBirth ? <p className="text-red-600">{formState.errors.dateOfBirth.message}</p> : ""}

        <Controller
          name="gender"
          control={control}
          render={({ field }) => (
            <Select
              selectedKey={field.value}
              onSelectionChange={(key) => field.onChange(key)}
              className="w-full my-3"
              placeholder="Gender"
            >
              <Select.Trigger>
                <Select.Value />
                <Select.Indicator />
              </Select.Trigger>
              <Select.Popover>
                <ListBox>
                  <ListBox.Item id="male" textValue="Male">
                    Male
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                  <ListBox.Item id="female" textValue="Female">
                    Female
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                </ListBox>
              </Select.Popover>
            </Select>
          )}
        />
        {formState.errors.gender && formState.touchedFields.gender ? <p className="text-red-600">{formState.errors.gender.message}</p> : ""}

        <Input {...register("password")} aria-label="Password" className="w-full my-3" type="password" placeholder="Enter your password" />
        {formState.errors.password && formState.touchedFields.password ? <p className="text-red-600">{formState.errors.password.message}</p> : ""}

        <Input {...register("rePassword")} aria-label="rePassword" className="w-full my-3" type="password" placeholder="Enter your repassword" />
        {formState.errors.rePassword && formState.touchedFields.rePassword ? <p className="text-red-600">{formState.errors.rePassword.message}</p> : ""}

        {/* ✅ الزرار بيتغير حسب الـ loading */}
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
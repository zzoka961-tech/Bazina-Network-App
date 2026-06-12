import React from "react";
import { Check } from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";

export default function Creatpost() {
 let form= useForm({
  defaultValues:{
    body:"",
    image:""

  }

 })
 let{register,handleSubmit}=form
 
function getpost(value) {
  console.log(value.image[0]);
  console.log(value.body);

  const formData = new FormData();
  formData.append("body", value.body);
  formData.append("image", value.image[0]);

  axios.post(
    "https://route-posts.routemisr.com/posts",
    formData,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
       
      },
    }
  ).then((res) => {
    console.log( res);
if (res?.data?.message === "post created successfully") {
  toast.success("success");
  form.reset()
}


    
    
      
    })
    .catch((err) => {
    console.log(err);
    
    });;
}






  

    
  

    

  
  
  return (
<Form
  onSubmit={handleSubmit(getpost)}
  className="flex flex-col gap-4 w-full max-w-xl mx-auto mt-10 px-4"
>
  <h1 className="font-bold text-center text-blue-600 mt-2 mb-1">
    Create Post
  </h1>

  {/* body */}
  <div className="flex flex-col gap-1">
    <Label>الاسم</Label>
    <input
      placeholder="اكتب هنا..."
      {...register("body")}
      className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
  </div>

  {/* image + button */}
  <div className="flex items-center justify-between gap-3">
    <label className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 cursor-pointer hover:bg-gray-50 transition text-sm text-gray-500">
      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
      </svg>
      Attach Image
      <input type="file" accept="image/*" className="hidden" {...register("image")} />
    </label>

    <Button type="submit">
      <Check />
      Create
    </Button>
  </div>
</Form>
  );
}
import React from 'react'
import { Envelope } from "@gravity-ui/icons";
import { Button, Input, Label, Modal, Surface, TextField } from "@heroui/react";
import { useForm } from 'react-hook-form';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useQueryClient } from '@tanstack/react-query';

export default function UploadProfilePhoto() {
   let Query= useQueryClient()

  let form=  useForm({
    defaultValues:{
        photo:""

    }


  })
 let{register,handleSubmit} =form
function photo(value) {
  console.log(value.photo[0]);

  const formData = new FormData();
  formData.append("photo", value.photo[0]);

  axios
    .put(
      "https://route-posts.routemisr.com/users/upload-photo",
      formData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    )
    .then((res) => {
      console.log(res);

     
      if (res?.data?.message) {
        toast.success(res.data.message);
        form.reset();
        Query.invalidateQueries({
            queryKey:["profile"]
        })
      }
    })
    .catch((err) => {
      console.log(err);
      toast.error(err?.response?.data?.message || "error");
    });
}
  return (
     <Modal >
      <Button className='rounded bg-blue-500 m-2' variant="body">upload photo</Button>
      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon className="bg-accent-soft text-accent-soft-foreground">
              
<svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 0 24 24" width="24"><path d="M0 0h24v24H0z" fill="none"/><path d="M3 8c0 .55.45 1 1 1s1-.45 1-1V6h2c.55 0 1-.45 1-1s-.45-1-1-1H5V2c0-.55-.45-1-1-1s-1 .45-1 1v2H1c-.55 0-1 .45-1 1s.45 1 1 1h2v2z"/><circle cx="13" cy="14" r="3"/><path d="M21 6h-3.17l-1.24-1.35c-.37-.41-.91-.65-1.47-.65h-6.4c.17.3.28.63.28 1 0 1.1-.9 2-2 2H6v1c0 1.1-.9 2-2 2-.37 0-.7-.11-1-.28V20c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-8 13c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/></svg>    
</Modal.Icon>
          <Modal.Heading>upload photo</Modal.Heading>
            
            </Modal.Header>
            <Modal.Body className="p-6">
              <Surface variant="default">
                <form onSubmit={handleSubmit(photo)} className="flex flex-col gap-4">
                
                    <Label>upload photo</Label>
                    <Input {...register('photo')} type='file'
                     
                      placeholder="Enter your photo"
                    />
                   
                  

                  <Modal.Footer>
                      <Button slot="close" variant="secondary">
                Cancel
              </Button>
                    <Button type="submit">upload photo</Button>
                  </Modal.Footer>
                </form>
              </Surface>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  )
}

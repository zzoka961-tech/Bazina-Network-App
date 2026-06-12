import React from 'react'
import { Envelope } from "@gravity-ui/icons";
import { Button, Input, Label, Modal, Surface, TextField } from "@heroui/react";
import { useForm } from 'react-hook-form';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useQueryClient } from '@tanstack/react-query';

export default function UpdatePost({postId}) {
  let Query=useQueryClient()
    let form =useForm({
        defaultValues:{
            body:"",
            image:""


        }
       
    })
     let {register,handleSubmit}=form
     function ubdate(value){
        console.log(value.body);
             console.log(value.image[0]);
             let formdata= new FormData
           formdata.append("body", value.body)  // ✅
             formdata.append("image",value. image[0])
             axios.put(`https://route-posts.routemisr.com/posts/${postId}`,formdata,{
              headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
       
      },
             }).then((res)=>{
              console.log(res);
              form.reset() 
              if(res)  {
                toast.success("updated")
                   Query.invalidateQueries({
            queryKey:["getpost"]
           

        })

              }           
             }).catch((err)=>{
              console.log(err);
              
             })

        
     }

  return (
   <>
    <Modal >
<Button className="flex items-center gap-2 px-3 py-1.5 text-sm border rounded bg-primary hover:opacity-90 transition">
  Update Post
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      opacity=".5"
      d="M12.8701 7C13.4224 7 13.8701 7.44772 13.8701 8V11.5858L15.5772 13.2929C15.9677 13.6834 15.9677 14.3166 15.5772 14.7071C15.1867 15.0976 14.5535 15.0976 14.163 14.7071L12.163 12.7071C11.9755 12.5196 11.8701 12.2652 11.8701 12V8C11.8701 7.44772 12.3178 7 12.8701 7Z"
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
    />
    <path
      d="M6.62655 8.83128C7.78285 6.55764 10.1453 5 12.8703 5C16.7363 5 19.8703 8.13401 19.8703 12C19.8703 15.866 16.7363 19 12.8703 19C10.8683 19 9.06394 18.1609 7.78684 16.8124C7.40708 16.4114 6.77414 16.3942 6.37315 16.7739C5.97215 17.1537 5.95494 17.7866 6.3347 18.1876C7.97378 19.9183 10.2965 21 12.8703 21C17.8408 21 21.8703 16.9706 21.8703 12C21.8703 7.02944 17.8408 3 12.8703 3C9.14249 3 5.94544 5.26566 4.57867 8.49486L3.98631 7.46887C3.71017 6.99058 3.09858 6.8267 2.62028 7.10284C2.14199 7.37899 1.97812 7.99058 2.25426 8.46887L4.00426 11.5C4.2804 11.9783 4.89199 12.1421 5.37028 11.866L8.40137 10.116C8.87967 9.83984 9.04354 9.22825 8.7674 8.74996C8.49126 8.27167 7.87967 8.10779 7.40137 8.38393L6.62655 8.83128Z"
      fill="currentColor"
    />
  </svg>
</Button>
      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon className="bg-accent-soft text-accent-soft-foreground">
              

<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" >
<path
          opacity=".5"
          d="M12.8701 7C13.4224 7 13.8701 7.44772 13.8701 8V11.5858L15.5772 13.2929C15.9677 13.6834 15.9677 14.3166 15.5772 14.7071C15.1867 15.0976 14.5535 15.0976 14.163 14.7071L12.163 12.7071C11.9755 12.5196 11.8701 12.2652 11.8701 12V8C11.8701 7.44772 12.3178 7 12.8701 7Z"
          fill="currentColor"
          fill-rule="evenodd"
          clip-rule="evenodd"
        />
        <path
          d="M6.62655 8.83128C7.78285 6.55764 10.1453 5 12.8703 5C16.7363 5 19.8703 8.13401 19.8703 12C19.8703 15.866 16.7363 19 12.8703 19C10.8683 19 9.06394 18.1609 7.78684 16.8124C7.40708 16.4114 6.77414 16.3942 6.37315 16.7739C5.97215 17.1537 5.95494 17.7866 6.3347 18.1876C7.97378 19.9183 10.2965 21 12.8703 21C17.8408 21 21.8703 16.9706 21.8703 12C21.8703 7.02944 17.8408 3 12.8703 3C9.14249 3 5.94544 5.26566 4.57867 8.49486L3.98631 7.46887C3.71017 6.99058 3.09858 6.8267 2.62028 7.10284C2.14199 7.37899 1.97812 7.99058 2.25426 8.46887L4.00426 11.5C4.2804 11.9783 4.89199 12.1421 5.37028 11.866L8.40137 10.116C8.87967 9.83984 9.04354 9.22825 8.7674 8.74996C8.49126 8.27167 7.87967 8.10779 7.40137 8.38393L6.62655 8.83128Z"
          fill="currentColor"
        />
</svg>       </Modal.Icon>
              <Modal.Heading>update post</Modal.Heading>
            
            </Modal.Header>
            <Modal.Body className="p-6">
              <Surface variant="default">
                <form onSubmit={handleSubmit(ubdate)} className="flex flex-col gap-4">
                  <TextField className="w-full" variant="secondary">
                    <Label>update</Label>
                    <Input
                      {...register('body')}
                      placeholder="update your post"
                    />
<label className="w-full flex items-center gap-3 border border-gray-300 rounded-lg px-4 py-2 cursor-pointer hover:bg-gray-50 transition w-fit">
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
  </svg>
  <span className="text-sm text-gray-500">Attach Image</span>
  <input type="file" className="hidden" {...register('image')} />
</label>
                 
                  </TextField>

                  <Modal.Footer>
                      <Button slot="close" variant="secondary">
                Cancel
              </Button>
                    <Button type="submit">update post</Button>
                  </Modal.Footer>
                </form>
              </Surface>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
   
   </>
  )
}

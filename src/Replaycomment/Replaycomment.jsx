import React from 'react'
import { Envelope } from "@gravity-ui/icons";
import { Button, Input, Label, Modal, Surface, TextField } from "@heroui/react";
import { useForm } from 'react-hook-form';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useQuery, useQueryClient } from '@tanstack/react-query';

export default function Replaycomment({ postId, commentId }) {
    let Query=useQueryClient()
  
    
    
    
    
    let form=useForm({
        defaultValues:{
            content:"",
        

        }
    })
    let{register,handleSubmit}=form

    function replay(value){
       
        let formdata=new FormData()
        formdata.append("content",value.content)
      
        axios.post(`https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}/replies`,formdata,{
            headers:{
               Authorization: `Bearer ${localStorage.getItem("token")}`,
            }
        }).then((res)=>{
            console.log(res?.data?.message);
            if(res?.data?.message==="reply created successfully"){
                toast.success("reply created successfully")
                form.reset()
        
            }
            
        }).catch((err)=>{
            console.log(err);
            
        })
        
    }
  return (
    <Modal >
      <Button className='text-blue-600' variant="solid">replay comment
</Button>
      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon className="bg-accent-soft text-accent-soft-foreground">
              
<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16"><path fill="currentColor" fillRule="evenodd" d="m4.772 11.795.071-.851-.695-.496C3.156 9.743 2.5 8.648 2.5 7c0-1.563.59-2.62 1.48-3.323C4.913 2.94 6.305 2.5 8 2.5s3.087.44 4.02 1.177c.89.702 1.48 1.76 1.48 3.323s-.59 2.62-1.48 3.323C11.087 11.06 9.695 11.5 8 11.5q-.108 0-.213-.002l-.59-.013-.44.391-1.77 1.572a.204.204 0 0 1-.338-.17zm2.981 1.202L5.984 14.57a1.704 1.704 0 0 1-2.83-1.415l.123-1.484C1.877 10.674 1 9.117 1 7c0-4 3.134-6 7-6s7 2 7 6-3.134 6-7 6q-.124 0-.247-.003M8.75 5a.75.75 0 0 0-1.5 0v1.25H6a.75.75 0 0 0 0 1.5h1.25V9a.75.75 0 0 0 1.5 0V7.75H10a.75.75 0 0 0 0-1.5H8.75z" clipRule="evenodd"/></svg>              </Modal.Icon>
              <Modal.Heading>replay comment</Modal.Heading>
            
            </Modal.Header>
            <Modal.Body className="p-6">
              <Surface variant="default">
                <form onSubmit={handleSubmit(replay)} className="flex flex-col gap-4">
                  <TextField className="w-full" variant="secondary">
                    <Label>Comment</Label>
                    <Input
                      {...register('content')}
                      placeholder="Enter your comment"
                    />
                  
                  </TextField>
  

                  <Modal.Footer>
                      <Button slot="close" variant="secondary">
                Cancel
              </Button>
                    <Button type="submit">Send Comment</Button>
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

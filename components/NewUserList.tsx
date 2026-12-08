"use client"; 

import { getUser } from "@/lib/users";
import { User } from "@/types/user";
import { useEffect, useState } from "react";
import Image from "next/image"; 
 

const NewUserList = () => {
  const[userList, setUserList] = useState<User[]>([]); 
  const[loading, setLoading] = useState(true); 
 
  useEffect(() => {
     const loadUser = async () => {
         const data = await getUser(); 
 
         setUserList(data); 
         setLoading(false); 
     }
     loadUser(); 
  }, []); 
 
  if(loading){
     return <p className="text-zinc-500 italic">Loading the List... </p>
  }
  if(userList.length === 0){
       return <p className="text-zinc-500 italic">No Digimon Found</p>
  }
 
     return (
     <ul className="grid grid-cols-5 gap-4 pt-4">
         {
         userList.map((user) => (
             <li key={user.id} className=" text-sm flex flex-col  bg-white w-60 rounded-lg p-2 border border-slate-700">
                   <Image 
                    src="/blobmon.png"
                    alt="The best Digimon ever."
                    width={96}
                    height={96} 
                    className="h-20 w-20 rounded-sm mx-auto"
                    />
                    <span className="flex gap-2">
                        <div className="font-semibold">Name: </div>
                        <div>{user.name}</div>
                        </span>
                        <span className="flex gap-2">
                        <div className="font-semibold">Email: </div>
                        <div>{user.email}</div>
                        </span>
                        <span className="flex gap-2">
                        <div className="font-semibold">Company: </div>
                        <div >{user.company.name}</div>
                        </span>
                    
                 
             </li>
         ))
     }
     </ul>
   )
}

export default NewUserList

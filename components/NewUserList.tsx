"use client";

import { getUser } from "@/lib/users";
import { User } from "@/types/user";
import { FormEvent, useEffect, useState } from "react";
import Image from "next/image";
import UserCard from "./UserCard";


const NewUserList = () => {
    const [userList, setUserList] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [searchName, setName] = useState(""); 

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault(); 
        setName(search); 
    }

    const match = userList.filter((user) => 
    user.name.toLowerCase().includes(searchName.toLowerCase().trim())
    );

    useEffect(() => {
        const loadUser = async () => {
            const data = await getUser();

            setUserList(data);
            setLoading(false);
        }
        loadUser();
    }, []);

    if (loading) {
        return <p className="text-zinc-500 italic">Loading the List... </p>
    }
    if (userList.length === 0) {
        return <p className="text-zinc-500 italic">No Digimon Found</p>
    }

    return (
        <div>
            <form onSubmit={handleSubmit} className = " mb-6 flex gap-2 w-100 mx-auto">
            <input 
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search By Name"
            className="flex-1 rounded-sm border border-zinc-300 px-3 py-2 bg-white"
            />
            <button
            type="submit"
            className="rounded-sm text-white bg-zinc-900 px-3 py-2"
            >
                Submit
            </button>

            </form>
           {
            match.length === 0 ? (
              <p className="text-zinc-500 italic">No Names Matched {searchName}</p>      
            ) :
           ( <ul className="grid grid-cols-5 gap-4 pt-4">
                {
                    match.map((user) => (
                        <UserCard key={user.id} name={user.name} email={user.email} company={user.company.name} />
                    ))
                }
            </ul>)}
           </div>
            )
        
}

export default NewUserList

import { User } from "@/types/user";

export const getUser = async ():Promise<User[]> => {
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/users"); 
        if(!response.ok){
            throw new Error("The list did not come back. Status: " + response.status);
        }
        return await response.json(); 
    }catch(error){
        console.log(error); 
        return []; 
    }
}
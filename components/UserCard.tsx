import Image from "next/image"; 

interface UserCardProps{
    name: string; 
    email: string; 
    company: string; 
  }

const UserCard = ({name, email, company}: UserCardProps) => {
  
  
    return (
     <li className=" text-sm flex flex-col  bg-white w-60 rounded-lg p-2 border border-slate-700">
                       <Image 
                        src="/blobmon.png"
                        alt="The best Digimon ever."
                        width={96}
                        height={96} 
                        className="h-20 w-20 rounded-sm mx-auto"
                        />
                        <span className="flex gap-2">
                            <div className="font-semibold">Name: </div>
                            <div>{name}</div>
                            </span>
                            <span className="flex gap-2">
                            <div className="font-semibold">Email: </div>
                            <div>{email}</div>
                            </span>
                            <span className="flex gap-2">
                            <div className="font-semibold">Company: </div>
                            <div >{company}</div>
                            </span>
                        
                     
                 </li>
  )
}

export default UserCard

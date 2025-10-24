import { useContext } from "react";
import userContext from "../../Context/userContext";

export default function Profile(){
    const {user} = useContext(userContext);
 return (
    <div className="bg-amber-600 p-4 text-white text-xl">
      <h2>Profile</h2>

      {!user ? (
        <div>Please Login</div>
      ) : (
        <div>Welcome {user.userName}</div>
      )}
    </div>
  );  
       
            
     
   
}
import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import useGithubInfo from "./Components/GithubInfo";


function App() {
const [userName, setUsername] = useState("")
const [data, setData] = useState([]);
const handlebuttonClick = async ()=>{
  const result = await useGithubInfo(userName)
  setData(result);
}
  return (
    <>
    <div className="bg-gray-800 text-3xl text-white text-center p-4 m-4 ">Github Profile</div>
    <div className="bg-amber-500">
      <input 
      className="border-2 border-gray-400 rounded-3xl w-full"
      type="text"
      value={userName}
      onChange={(e)=> setUsername(e.target.value)}
      />
      <button
      onClick={handlebuttonClick}>
        click me
      </button>
    </div>

    <div className="grid grid-cols-2">
      <div className="col-span-1">
        <img src={data.avatar_url} alt="Github avtar" className="rounded w-40 h-40"/>
      </div>
      <div className="col-span-1">
        <p>Followers:{data.followers}</p>
        <p>Following:{data.following}</p>
        <p>Public-repo:{data.public_repos}</p>
      </div>
    </div>
    </>
  )
}

export default App;

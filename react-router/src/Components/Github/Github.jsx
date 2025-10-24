import { useEffect, useState } from "react"
import { useLoaderData } from "react-router"

export default function Github(){
    const data = useLoaderData();
    // const [data, setData] = useState([]);
    // useEffect(()=>{
    //     fetch('https://api.github.com/users/Rahul-kumar29')
    //     .then((res)=> res.json())
    //     .then((data)=> {
    //         console.log(data)
    //         setData(data);
    //     })
    // }, [])

    return(
        <>
        <div className="m-4 bg-gray-600 p-5 text-center text-3xl text-white" >
            Github Followers: {data.followers}

<img src={data.avatar_url} alt="github avatar" className="h-36 w-32"></img>
        </div>
        </>
    )
}

export const githubInfoLoader = async ()=>{
    const response = await fetch('https://api.github.com/users/Rahul-kumar29')
    return response.json();
}
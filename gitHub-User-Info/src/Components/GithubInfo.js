import { useEffect, useState } from "react";

export default function useGithubInfo(userName){
    const[data, setData] = useState({});

    useEffect(()=>{
        if(!userName) return;

        fetch(`https://api.github.com/users/${userName}`)
        .then((res)=> res.json())
        .then((res)=> setData(res))
        .catch((err)=> console.error(err))
    },[userName])
    return data;
}
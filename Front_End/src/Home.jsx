import {useEffect, useState} from "react";
import axios from "axios";

function Home(){
    const [message, setMessage] = useState("")

    useEffect(() => {
        axios.get("http://localhost:8087/helloMessage")
            .then(res=>setMessage(res.data))
            .catch(err=>console.log(err))
    }, []);

    return(
        <>
            <h1>Message Component</h1>
            <h2>{message}</h2>
        </>
    )
}

export  default  Home
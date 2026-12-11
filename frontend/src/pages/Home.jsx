import { useState , useEffect } from "react";
import API from "../services/api";

function Home(){
    const[backendstatus , setBackendStatus] = useState("checking");
    useEffect(()=>{
        API.get("check/").then((response)=>{
            setBackendStatus(response.data.message)
        })
        .catch((error)=>{
            console.error(error);
            setBackendStatus("backend connection failed!")
        });

    },[]);

    return(
        <div>
            <h1>shopping</h1>
            <h2>the slipkart</h2>

            <p>backend status:</p>
            <p>{backendstatus}</p>

        </div>
    );

}

export default Home;
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Get_Request_Error, Get_Request_Pedding, Get_Request_Success } from "../redux/action/PostActionCreate";
import axios from "axios";


function Redux_Api(){

    const {loading, data, errormsg} = useSelector(store => store)
    const dispatch = useDispatch()

    console.log(data.data)
    

    useEffect(() => {
        dispatch(Get_Request_Pedding())
        setTimeout(() => {
            axios.get('https://gauravgitacc.github.io/postAppData/posts.json')
            .then((data) => dispatch(Get_Request_Success(data)))
            .catch((err) => dispatch(Get_Request_Error("Please Check Your Get Api")))
        },1000)
    },[])


    return(
        <>
            {
                loading && <h1>Loading...</h1>
            }
            {
                data.data && data.data.map((item) => (
                    <div key={item.id}>
                        <h1>{item.title}</h1>
                        <p>{item.body}</p>
                    </div>
                ))
            }
        </>
    )
}

export default Redux_Api
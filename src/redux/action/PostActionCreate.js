import { GET_REQUEST_ERROR, GET_REQUEST_PENDDING, GET_REQUEST_SUCCESS } from "./ActionType"


export const Get_Request_Pedding = () => {
    return{
        type : GET_REQUEST_PENDDING
    }
}

export const Get_Request_Success = (data) => {
    return{
        type: GET_REQUEST_SUCCESS,
        payload: data
    }
}

export const Get_Request_Error = (error) => {
    return{
        type: GET_REQUEST_ERROR,
        payload: error
    }
}
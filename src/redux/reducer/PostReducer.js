import { GET_REQUEST_ERROR, GET_REQUEST_PENDDING, GET_REQUEST_SUCCESS } from "../action/ActionType"


const initialState = {
    loading: false,
    data: [],
    errormsg: ""
}

export const PostReducer = (state = initialState, action) => {

    if(action.type === GET_REQUEST_PENDDING){
        return{
            ...state,
            loading: true,
            errormsg: ""
        }
    }
    else if(action.type === GET_REQUEST_SUCCESS){
        return{
            ...state,
            data: action.payload,
            loading: false,
            errormsg: ""
        }
    }
    else if(action.type === GET_REQUEST_ERROR){
        return{
            ...state,
            errormsg: action.payload,
        }
    }
    else
    {
        return state
    }
}
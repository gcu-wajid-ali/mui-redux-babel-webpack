import { FETCH_START, FETCH_END, FETCH_ERROR, CHANGE_PASSWORD, CREATE_POST } from '../Actions/loginAction';


export const loginReducer= (
  state={
    email:'',
    password:'',
    fetch:false,
    error:'',
    response:'',
    Blogs:[]
  }
  , action) => {
    //console.log(action)    
 
    switch (action.type) {

        case FETCH_START:

             return {  ...state, fetch:true, ...action.payload }

        case FETCH_END:

             return {  ...state, response:action.payload.response, fetch:false  }

        case FETCH_ERROR:

              return {   ...state, error:action.payload.error.stack, fetch:false   }

        case CHANGE_PASSWORD:

               return {   ...state, ...action.payload  }

        case CREATE_POST:

               return {   ...state, Blogs: [...state.Blogs, action.newItem]    }
       
        default:
          return state;

    }
  };
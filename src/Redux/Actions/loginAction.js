import axios from 'axios'
export const  FETCH_START = 'FETCH_START';
export const  FETCH_END = 'FETCH_END';
export const  FETCH_ERROR = 'FETCH_ERROR';
export const  CHANGE_PASSWORD = 'CHANGE_PASSWORD';
export const  CREATE_POST = 'CREATE_POST';


export function loginAction( email,password ){

    return dispatch=>{


        dispatch( fetchStart( email, password ) ) 

     
        axios.get('http://rest.learncode.academy/api/:user/:collection')
            .then(function (response) {

                console.log(response);

                dispatch(fetchEnd(response.data)) 
            })
            .catch(function (error) {
                console.log(error);
                dispatch(fetchError(error)) 
            });

    }
}

export function fetchStart( email, password ){
    return{
            type: FETCH_START,
            payload: { email, password }           
     }
}
export function fetchEnd( response ){
    return{
            type: FETCH_END, 
            payload:{ response }           
     }
}

export function fetchError( error ){
    return{
            type: FETCH_ERROR,   
            payload:{ error }         
     }
}

export function changePassword( password ){
    return{
            type: CHANGE_PASSWORD,   
            payload:{ password }         
     }
}

export function createPost( post ){
    return{
            type: CREATE_POST,   
            newItem: post        
     }
}





// export function loginAction(email, password){
//     return (dispatch)=>{
//         dispatch({
//             type: LOGIN,
//             payload:   axios.get('/user?ID=12345')
//                         .then(function (response) {
            
//                             console.log(response);
            
                            
//                         })
//                         .catch(function (error) {
//                             console.log(error);
                        
                            
//                         })

//                     })
                    
//      }
// }
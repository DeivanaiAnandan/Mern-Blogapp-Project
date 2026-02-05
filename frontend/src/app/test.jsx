// import { configureStore } from "@reduxjs/toolkit";

// export const store = configureStore({
//     reducer:{
//          auth: authReducer,
//     }
   
// })
// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// const initialState={
//     user:null,
//     isLoading:false,
//     isError:false,
//     isSuccess:false,
//     message:null
// }

// export const register = createAsyncThunk('auth/register', async(user, thunkAPI)=>{
//     return await authService.register(user);
// })

// export const register = async(userData)=>{
//     const response = await axios.post('api/users/', userData)
//     if(response.data){
//         localStorage.setItem('user', JSON.stringify(response.data))
//     }
//     return response.data
// }
// export const authSlice = createSlice({
//     name:"auth",
//     initialState,
//     reducers:{
//         reset:(state)=>{
//             state.isLoading = false,
//             state.isError =false,
//             state.isSuccess=false,
//             state.message=""
//     },
//     extraReducers:()=>{

//     } 
//     }
  
// })

// function Login(){
//     const [form, setForm]= useState({
//         email:"",
//         pass1:"",
//         pass2:""
//     });

//     const {email,pass1,pass2}= form;

//     const onChange=(e)=>{
//         setForm((prevState=()=>{
//             ...prevState,
//             [e.target.name] : e.target.value
//         }))
//     }
//     onSubmit=()=>{
//         e.preventDefault();
//         if(pass1=pass2){
//             toast.eror("error")
//         }else{
//             const userD={

//             }
//         }
//     }
// return(
//     <form>

//     </form>
// )
// }
// export Login
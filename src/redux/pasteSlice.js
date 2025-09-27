import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';

const initialState = {
    //data aega - intial value me
    pastes:localStorage.getItem("pastes") 
    ? JSON.parse(localStorage.getItem("pastes"))
    :[]
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addToPaste: (state, action) => {
      const paste = action.payload;
      //alredy existing wala case
      state.pastes.push(paste);
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("Paste Created Successfully!");
    },
    updateToPaste: (state, action) => {
      const paste  = action.payload;
      const index = state.pastes.findIndex((item)=>
      item._id === paste._id);

      if(index >= 0){
        state.pastes[index] = paste;
        localStorage.setItem("pastes", JSON.stringify(state.pastes));
        toast.success("Paste Updated!");
      }
    },
    removeFromPaste: (state, action) => {
      const pasteId  = action.payload;

      console.log(pasteId);
      const index = state.pastes.findIndex((item)=>
      item._id === pasteId);

      if(index >= 0){
        state.pastes.splice(index, 1);

        localStorage.setItem("pastes", JSON.stringify(state.pastes));

        toast.success("Paste deleted")
      }
    },
    resetAllPastes: (state, action) => {
      state.pastes = [];
      localStorage.removeItem("pastes");
      toast("Removed all pastes")
    },
  },
})

// Action creators are generated for each case reducer function
export const { addToPaste, updateToPaste, removeFromPaste, resetAllPastes} = pasteSlice.actions

export default pasteSlice.reducer
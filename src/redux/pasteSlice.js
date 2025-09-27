import { createSlice } from '@reduxjs/toolkit'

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
      
    },
    updateToPaste: (state, action) => {
      
    },
    removeFromPaste: (state, action) => {
      
    },
    resetAllPastes: (state, action) => {
      
    },
  },
})

// Action creators are generated for each case reducer function
export const { addToPaste, updateToPaste, removeFromPaste, resetAllPastes} = pasteSlice.actions

export default pasteSlice.reducer
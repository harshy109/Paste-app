import React from 'react'
import {useState,useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useSearchParams } from 'react-router';
import { addToPaste, updateToPaste } from '../redux/pasteSlice';
import toast from 'react-hot-toast';

const Home = () => {
    const [title, setTitle] = useState('');
    const [value, setValue] = useState('');
    const [searchParams, setSearchParams] = useSearchParams();
    const pasteId = searchParams.get("pasteId")
    const dispatch = useDispatch();
    const allPastes = useSelector(state => state.paste.pastes)
    
    useEffect(() => {
        if(pasteId){
            const paste = allPastes.find((p)=> p._id === pasteId);
            setTitle(paste.title);
            setValue(paste.content);
        }
    }, [pasteId])

    function createPaste(){
        const paste = {
            title: title ,
            content: value,
            _id: pasteId || 
                Date.now().toString(36),
            createdAt: new Date().toISOString(),
        };

        if(paste.title==""){
            toast("Please Enter Valid Title!")
        }
        else if(paste.content==""){
            toast("Please Enter Valid Content!")
        }
        else{
            if(pasteId){
            //update
            dispatch(updateToPaste(paste))
        }
        else{
            //create
            dispatch(addToPaste(paste))
        }

        setTitle("");
        setValue("");
        setSearchParams({});
        }
    }

  return (
    <div>
        <div className='flex flex-row m-4 w-150 gap-4 place-content-between'>
            <input
            type="text" 
            placeholder='Enter title here'
            className='pl-4 w-[66%] p-2 bg-gray-950 rounded-2xl'
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
            ></input>

            <button 
             onClick={createPaste}
             className='w-[30%] font-semibold bg-[#646cff] rounded-2xl px-2'>
                {pasteId ? "Update To Paste" : "Create To Paste"}
            </button>
            
        </div>

        <div>
            <textarea 
            className='px-4 py-2 m-4 w-150 bg-gray-950 rounded-2xl min-w-[500px]'
            placeholder='Enter content here'
            value={value}
            onChange={(e)=>setValue(e.target.value)}
            rows={20}
            >

            </textarea>
        </div>
    </div>
  )
}

export default Home
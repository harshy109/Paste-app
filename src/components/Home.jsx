import React from 'react'
import {useState} from 'react'
import { useSearchParams } from 'react-router';

const Home = () => {
    const [title, setTitle] = useState('');
    const [value, setValue] = useState('');
    const [searchParams, setSearchParams] = useSearchParams();
    const pasteId = searchParams.get("pasteId")
  return (
    <div>
        <div className='flex flex-row m-4 gap-4 place-content-between'>
            <input
            type="text" 
            placeholder='Enter title here'
            className='pl-4 w-[66%] p-2 bg-gray-950 rounded-2xl'
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
            ></input>

            <button className='w-[30%] bg-[#646cff] rounded-2xl px-2'>
                {pasteId ? "Update To Paste" : "Create To Paste"}
            </button>
            
        </div>

        <div>
            <textarea 
            className='px-4 py-2 m-4 bg-gray-950 rounded-2xl min-w-[500px]'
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
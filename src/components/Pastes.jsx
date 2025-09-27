import React from 'react'
import { FaPenToSquare, FaTrashCan, FaEye, FaCopy, FaArrowUpFromBracket, FaMagnifyingGlass, FaCalendar} from "react-icons/fa6"
import {useState} from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { removeFromPaste, updateToPaste } from '../redux/pasteSlice';
import { Link } from 'react-router';
import toast from 'react-hot-toast';

const Pastes = () => {
  const pastes = useSelector(state => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  const months = [
    "January", "February", "March", "April", "May", "June", "July","August", "September", "October","November", "December"
  ];

  const filteredData = pastes.filter(
    (paste)=> paste.title.
    toLowerCase().includes
    (searchTerm.toLowerCase())
  );

  function handleDelete(id){
    dispatch(removeFromPaste(id));
  }

  const handleShare = async (url) => {
  try {
    if (navigator.share) {
      await navigator.share({
        title: 'Check out this paste',
        url,
      });
    } else {
      await navigator.clipboard.writeText(url);
      alert('Link copied to clipboard!');
    }
  } catch (err) {
    console.error('Share failed:', err);
  }
};


  function getFormattedDate(obj){
    const myDate = new Date(obj);
    console.log(myDate);
    const month = months[myDate.getMonth()];
    const day = myDate.getDate();
    const year = myDate.getFullYear();
    const string = month+" "+day+", "+year;
    console.log(month,", ",day);
    return(
      <>
      <p>{string}</p></>
    )
  }

  return (
    <div >
        <div className='pl-4 items-center gap-3 flex flex-row mt-4 ml-4 w-[600px] p-2 bg-gray-950 rounded-xl border-2 border-gray-600'>
          <FaMagnifyingGlass/>
        <input
         type="text"
         placeholder='Search in notes' 
         value={searchTerm}
         onChange={(e)=>setSearchTerm(e.target.value)}
         />
        </div>

         <div className='flex flex-col justify-self-start gap-5 mt-4 p-4 rounded-xl'>
          {
            filteredData.length >0 &&
            filteredData.map(
              (paste)=>
              {
                return(
                  <div key={paste?._id} className=' rounded-xl border-1 border-gray-600 bg-gray-950 w-150 flex flex-row place-content-between'>
                    <div className='flex flex-col flex-2 text-left px-5 py-3'>
                      <h2 className='font-bold text-2xl'>{paste.title}</h2>
                      <p className='text-gray-300 text-[1.1rem]'>
                        {paste.content.substr(0, 220)}
                        {paste.content.length > 250 && "...."}</p>
                    </div>
                    <div className='m-3'>
                        <div className='flex flex-row gap-3 m-2 place-content-evenly'>
                            <button>
                              <Link to={`/?pasteId=${paste?._id}`}>
                                {/* Edit */}
                                <div className='text-white border-1 border-gray-500 rounded-xl p-2'>
                                  <FaPenToSquare/>
                                </div>
                              </Link>
                            </button>
                            <button>
                              <Link to={`/pastes/${paste?._id}`}>
                                {/* View */}
                                <div className='text-white border-1 border-gray-500 rounded-xl p-2'>
                                  <FaEye /> 
                                </div>
                              </Link>
                            </button>
                            <button onClick={()=>handleDelete(paste._id)} >
                              {/* Delete */}
                              <div className='text-white border-1 border-gray-500 rounded-xl p-2'>
                                  <FaTrashCan/>
                                </div>
                            </button>
                            <button onClick={()=>{
                              navigator.clipboard.writeText(paste?.content)
                              toast("Copied to Clipboard")
                            }}>
                              {/* Copy */}
                              <div className='text-white border-1 border-gray-500 rounded-xl p-2'>
                                 <FaCopy/>  
                                </div>
                            </button>
                            <button onClick={handleShare}>
                              {/* Share */}
                              <div className='text-white border-1 border-gray-500 rounded-xl p-2'>
                                  <FaArrowUpFromBracket/>  
                                </div>
                            </button>
                      </div>
                      <div className='items-center gap-2 flex flex-row px-2'>
                        <FaCalendar/>
                        {getFormattedDate(paste?.createdAt)}
                      </div>
                    </div>
                  </div>
                )
              }
            )
          }
         </div>
    </div>
  )
}

export default Pastes
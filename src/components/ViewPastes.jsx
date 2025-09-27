import React from "react";
import Home from "./Home";
import { NavLink, useParams } from "react-router";
import { useSelector } from "react-redux";

const ViewPastes = () => {
  const { id } = useParams();
  const allPastes = useSelector((state) => state.paste.pastes);
  const paste = allPastes.filter((p) => p._id === id);

  return (
    <div>
      <div className=" w-150 flex flex-row m-4 gap-4 place-content-between">
        <input
          type="text"
          placeholder="Enter title here"
          className="pl-4 w-[66%] p-2 bg-gray-950 rounded-2xl"
          value={paste[0].title}
          disabled
          onChange={(e) => setTitle(e.target.value)}
        ></input>

        <NavLink
          to={`/?pasteId=${paste[0]?._id}`}
          className="w-[30%] bg-[#646cff] rounded-2xl px-2"
        >
          <h3 className="text-white font-semibold items-center pt-2">Edit</h3>
        </NavLink>
      </div>

      <div>
        <textarea
          className=" w-150 px-4 py-2 m-4 bg-gray-950 rounded-2xl min-w-[500px]"
          placeholder="Enter content here"
          value={paste[0].content}
          disabled
          onChange={(e) => setValue(e.target.value)}
          rows={20}
        ></textarea>
      </div>
    </div>
  );
};

export default ViewPastes;

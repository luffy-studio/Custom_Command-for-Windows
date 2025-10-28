import { useState, useEffect } from "react";
import "./App.css";
import Magnet from "./Components/UI/Magnet";
import Loging from "./Components/UI/Loging";
import LoginSignupForm from "./Components/LoginSignupForm";
import UplodDoc from "./Components/UplodDoc"
import { IoDocumentTextOutline } from "react-icons/io5";
import { IoMdResize } from "react-icons/io";
import { IoMdRemove } from "react-icons/io";
import { IoMdAdd } from "react-icons/io";


console.log("Backend URL:", import.meta.env.VITE_BACKEND_URL);

function App() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="h-full  flex justify-center items-center rounded-2xl  overflow-hidden w-full">
      {/* <UplodDoc /> */}
      <div
        className=" bg-gray-950 w-full h-[80%] rounded-2xl drop-shadow-xl"
      >
        <div className="bg-[#333] rounded-t-2xl flex items-center p-[15px] text-whitec relative">
          <div className="flex absolute h-[1] left-3">
            <button class="h-3.5 w-3.5 bg-[#ff605c]  rounded-xl mr-2"> <IoMdAdd className = " h-3.5 size-3 flex mx-auto rotate-45  "/></button>
            <button className="h-3.5 w-3.5 bg-[#ffbd44] rounded-xl mr-2"> <IoMdRemove className = " h-3.5 size-2.5 flex mx-auto  "/> </button>
            <button className =" flex justify-center  h-3.5 w-3.5 bg-[#00ca4e] rounded-xl"><IoMdResize className = " h-3.5 size-2.5 flex mx-auto rotate-270  "/></button>
          </div>
        </div>
        <div className="p-2.5">
          
          <UplodDoc />
        </div>
      </div>

    </div>
  );
}

export default App;

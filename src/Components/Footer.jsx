import React from 'react'
import {MdOutlineEmail} from "react-icons/md";
import {CiLinkedin} from "react-icons/ci";
import {FaGithub} from "react-icons/fa";

export default function Footer(){
    return (
        <div id="Footer" className="flex justify-around bg-purple-700 text-white p-10 md:p-12 items-center ">
            <div>
                <h1 className="text-2xl md:text-6xl font-bold ">Contact</h1>
                <h3 className="text-2xl md:text-2xl font-normal ">Feel free to reach out!</h3>
            </div>

            <ul className="text-sm md:text-xl ">
                <li className="flex gap-1 items-center">
                    <MdOutlineEmail size={20}/>spandankar2005@gmail.com
                </li>
                <li className="flex gap-1 items-center">
                    <CiLinkedin size={20}/><a>https://www.linkedin.com/in/mr-spandan-kar-297006369/</a>
                </li>
                <li className="flex gap-1 items-center">
                    <FaGithub size={20}/><a>https://www.github.com/Spandan-Kar</a>
                </li>
            </ul>
        </div>


    );

}
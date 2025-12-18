import React from 'react'
import AboutImg from "../assets/relaxing.png";
import {IoArrowForward} from "react-icons/io5"

function About(){
    return (
        <div id="About" className="text-white md:flex overflow-hidden items-center md:flex md:justify-center bg-black
        shadow-xl mx-0 md:mx-20 bg-opacity-30 rounded-lg p-12">

            <div>
                <h1 className="text-2xl md:text-4xl font-bold">About</h1>
                <div className="md:flex flex-wrap flex-col md:flex-row items-center">
                    <img className="md:h-80" src={AboutImg} alt="" />

                    <ul>
                        <div className="flex gap-3 py-4">
                            <IoArrowForward size={30} className="mt-1"/>

                            <span className="w-96">
                                <h1 className="text-xl md:text-2xl font-semibold leading-normal">React Developer</h1>
                                <p className="text-sm md:text-md leading-tight">Spandan is a React Developer who specializes in building responsive, component-driven 
                                    user interfaces using modern React. He focuses on writing clean, maintainable code 
                                    while delivering efficient and scalable front-end solutions. His work bridges design 
                                    intent with reliable technical execution.
                                </p>
                            </span>
                        </div>

                        <div className="flex gap-3 py-4">
                            <IoArrowForward size={30} className="mt-1"/>

                            <span className="w-96">
                                <h1 className="text-xl md:text-2xl font-semibold leading-normal">Java Backend Specialist</h1>
                                <p className="text-sm md:text-md leading-tight">
                                    Spandan is a Java Backend Specialist with a strong focus on building robust, scalable 
                                    server-side applications using Java and Spring Boot. He designs secure RESTful APIs, 
                                    implements authentication and data persistence, and ensures system reliability and 
                                    performance. His backend solutions emphasize clean architecture, maintainability, and 
                                    production readiness.
                                </p>
                            </span>
                        </div>

                        <div className="flex gap-3 py-4">
                            <IoArrowForward size={30} className="mt-1"/>

                            <span className="w-96">
                                <h1 className="text-xl md:text-2xl font-semibold leading-normal">DevOps & Cloud Engineering</h1>
                                <p className="text-sm md:text-md leading-tight">
                                    Spandan is a DevOps and Cloud Engineering professional focused on automating deployment 
                                    pipelines and building reliable, scalable cloud infrastructure. He works with 
                                    containerization, CI/CD workflows, and cloud services to ensure high availability and 
                                    operational efficiency. His approach emphasizes stability, security, and seamless 
                                    collaboration between development and operations teams.
                                </p>
                            </span>
                        </div>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default About
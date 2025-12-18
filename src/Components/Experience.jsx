import React from 'react'
import { FaCss3Alt, FaHtml5, FaJs, FaReact, FaJava, FaPython } from "react-icons/fa"
import { SiRedis, SiMongodb, SiSpringboot, SiJenkins, SiTensorflow, SiCplusplus } from "react-icons/si"
import { FaGoogle, FaAmazon } from "react-icons/fa"
import { RiNetflixFill } from "react-icons/ri"

export default function Experience(){
    return (
        <div id="Experience" className="p-10 md:p-24">
            <h1 className="text-2xl md:text-4xl text-white font-bold">Experience</h1>

            <div className="flex flex-wrap items-start justify-around">

                <div className="flex flex-wrap md:w-2/5 gap-8 md:p-12 py-10">
                    <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
                        <FaHtml5 color="#E34F26" size={50} />
                    </span>
                    <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
                        <FaCss3Alt color="#1572B6" size={50} />
                    </span>
                    <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
                        <FaJs color="#F7DF1E" size={50} />
                    </span>
                    <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
                        <FaReact color="#61DAFB" size={50} />
                    </span>
                    <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
                        <FaJava color="#ED8B00" size={50} />
                    </span>
                    <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
                        <SiSpringboot color="#6DB33F" size={50} />
                    </span>
                    <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
                        <SiMongodb color="#47A248" size={50} />
                    </span>
                    <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
                        <FaAmazon color="#DC382D" size={50} />
                    </span>
                    <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
                        <FaPython color="#3776AB" size={50} />
                    </span>
                    <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
                        <SiTensorflow color="#FF6F00" size={50} />
                    </span>
                    <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
                        <SiCplusplus color="#00599C" size={50} />
                    </span>
                    <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
                        <SiJenkins color="#D24939" size={50} />
                    </span>
                </div>

                <div className="flex flex-col gap-6 md:w-1/2">

                    <div className="flex gap-6 bg-slate-950 bg-opacity-45 rounded-lg p-4 items-start">
                        <FaGoogle color="#4285F4" size={50}/>
                        <span className="text-white">
                            <h2 className="leading-tight">Software Engineer @ Google</h2>
                            <p className="text-sm leading-tight font-thin">July 2025 - Present</p>
                            <ul className="text-sm p-2">
                                <li>- Working on backend systems powering millions of services</li>
                                <li>- Provide efficient cost optimization while increasing profits</li>
                                <li>- Collaborating with cross functional teams to deliver production ready solutions</li>
                                <li>- Designing high performance REST APIs for critical business workflows</li>
                            </ul>
                        </span>
                    </div>

                    <div className="flex gap-6 bg-slate-950 bg-opacity-45 rounded-lg p-4 items-start">
                        <FaAmazon color="#FF9900" size={50}/>
                        <span className="text-white">
                            <h2 className="leading-tight">Software Engineer @ Amazon</h2>
                            <p className="text-sm leading-tight font-thin">July 2023 - June 2025</p>
                            <ul className="text-sm p-2">
                                <li>- Developed scalable backend services supporting high-traffic e-commerce workflows</li>
                                <li>- Designed and implemented fault-tolerant microservices using Java and Spring Boot</li>
                                <li>- Improved system reliability by introducing monitoring, alerting, and performance tuning</li>
                                <li>- Collaborated with global engineering teams to deliver features at massive scale</li>
                            </ul>
                        </span>
                    </div>

                    <div className="flex gap-6 bg-slate-950 bg-opacity-45 rounded-lg p-4 items-start">
                        <RiNetflixFill color="#E50914" size={50}/>
                        <span className="text-white">
                            <h2 className="leading-tight">Analyst @ Netflix</h2>
                            <p className="text-sm leading-tight font-thin">January 2021 - June 2023</p>
                            <ul className="text-sm p-2">
                                <li>- Analyzed large-scale user behavior data to improve content recommendation accuracy</li>
                                <li>- Built internal dashboards to track engagement, retention, and streaming performance metrics</li>
                                <li>- Optimized data pipelines to reduce processing latency and improve reporting efficiency</li>
                                <li>- Worked closely with product and data science teams to support data-driven decisions</li>
                            </ul>
                        </span>
                    </div>

                </div>
            </div>
        </div>
    );
}
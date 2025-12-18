import React from 'react'
import ProjectCard from './ProjectCard';
import carImg from "../assets/car.png"
import dogImg from "../assets/dog.png"
import houseImg from "../assets/house.png"
import lawgeeksImg from "../assets/lawgeeks.png"
import libraryImg from "../assets/library.png"
import umeedImg from "../assets/umeed.png"


export default function Projects(){
    return (
        <div id="Projects" className="p-10 md:p-24 text-white">
            <h1 className="text-2xl md:text-4xl text-white font-bold">Projects</h1>
            <div className="py-12 px-8 flex flex-wrap gap-5">
                <ProjectCard
  title="Dog Breed Identification"
  main="CNN- and MobileNetV2-based image classification system for accurate dog breed recognition. Built with transfer learning and optimized preprocessing."
  imag= {dogImg}
/>

<ProjectCard
  title="Car Price Prediction"
  main="Market-aware ML model that estimates car value using make, model, and year. Designed to support informed buy–sell decisions."
  imag={carImg}
/>

<ProjectCard
  title="House Price Prediction"
  main="Predictive analytics engine estimating property prices from location and specifications. Tailored for practical real-estate decision-making."
  imag={houseImg}
/>

<ProjectCard
  title="LawGeeks"
  main="AI-powered legal advisor that reads legal documents and extracts key clauses, transactions, and risks. Converts complex text into actionable insights."
  imag={lawgeeksImg}
/>

<ProjectCard
  title="Umeed"
  main="AI mental health chatbot supporting emotionally distressed students and adults. Focused on empathetic dialogue and positive behavioral reinforcement."
  imag={umeedImg}
/>

<ProjectCard
  title="Aurora Stacks"
  main="A modern library management system for cataloging, issuing, and administration. Engineered with clean architecture and intuitive workflows."
  imag= {libraryImg}
/>
            </div>
        </div>
    );
}
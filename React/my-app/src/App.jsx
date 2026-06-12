import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Product from './Product'
import images from "./assets/images.jpeg";


function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="max-w-4xl bg-white rounded-xl shadow-lg overflow-hidden">
        
        <div className="bg-blue-600 text-white p-6 text-center">
          <h1 className="text-4xl font-bold">Welcome to My Portfolio</h1>
          <p className="mt-2">React & Tailwind CSS Assignment</p>
        </div>

        <img
          src={images}
          alt="Technology"
          className="w-full h-72 object-cover"
        />

        <div className="p-8">
          <h2 className="text-2xl font-semibold text-blue-800 mb-4">About Me</h2>

          <p className="text-gray-700 mb-6">
            Hello! My name is Marlene. I am a Software Engineering student
            passionate about web development and creating modern applications
            using React and Tailwind CSS.
          </p>

          <form className="space-y-4"> 
            <div>
              <label className="block font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-300  rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-medium text-gray-700 mb-1">
                Message
              </label>
              <textarea
                placeholder="Write a message..."
                rows="4"
                className="w-full border rounded-lg p-3"
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Submit
            </button>
          </form>

          <div className="mt-6">
            <a
              href="https://react.dev"
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 hover:underline"
            >
              Learn More About React
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
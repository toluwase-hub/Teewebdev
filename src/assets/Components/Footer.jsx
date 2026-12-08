import React from 'react'
import { Link } from 'react-router-dom'
import { FaTwitter } from "react-icons/fa";
import { CiFacebook } from "react-icons/ci";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaTiktok } from "react-icons/fa";


const Footer = () => {

     const PhoneNumber = "+2349043933210";
  const message =
    "Hello, Dev%20Tee%20i%20came%20across%20Your%20Portfolio%20and%20wanted%20reach%20out!";
  const whatsappurl = `https://wa.me/${PhoneNumber}?text=${message}`;
  return (
    <div className='bg-[url(/images/fixedbackgroundpics.jpg)] bg-no-repeat bg-center bg-cover bg-fixed w-screen relative text-white py-10'>
        <div className='bg-black/70 absolute inset-0'></div>

    <div className='contains relative grid lg:grid-cols-5 md:grid-cols-3 grid-cols-1 gap-5 bg-white/20 px-6 py-5 pt-8 rounded-3xl'>

    <div className='lg:col-span-1 md:col-span-1 col-span-2 flex flex-col gap-4'>
        <div>
            <h1 className='text-2xl font-medium'>TEE WEBSITE DEV</h1>

            <div className='flex gap-2 py-3 text-white/80'>
                <div className='hover:text-blue-600 hover:scale-150 transition-all duration-200'>< FaTwitter size={15}/></div>
                <div className='hover:text-blue-600 hover:scale-150 transition-all duration-200'>< CiFacebook size={15}/></div>
                <div className='hover:text-blue-600 hover:scale-150 transition-all duration-200'> < FaLinkedin size={15}/></div>
                <div className='hover:text-blue-600 hover:scale-150 transition-all duration-200'>< FaInstagram size={15}/></div>
                <div className='hover:text-blue-600 hover:scale-150 transition-all duration-200'>< FaTiktok size={15}/></div>
            </div>
        </div>

        <div>
            <h1>
                Fullstack Web Developer Crafting clean and responsive web experiences.
            </h1>
            
        </div>
    </div>

    <div>

        <div className='mb-2'>
            <h1 className='font-bold text-lg'>Quick Links</h1>
            <div className='border-t-2  border-blue-600 w-20 '></div>
        </div>

        <div>
            <ul className='flex flex-col gap-1'>
               <Link to="/" ><li className='hover:underline hover:text-blue-600 '>Home</li></Link>
               {/* <Link to="/About"><li  className='hover:underline hover:text-blue-600 '>About</li></Link>  
               <Link to="/Ourservice"><li className='hover:underline hover:text-blue-600 '>Services</li></Link>  */}
                <Link to="/Contact"><li className='hover:underline hover:text-blue-600 '>Contact</li></Link>

            </ul>
        </div>
    </div>

    <div>

        <div className='mb-2'>
            <h1 className='font-bold text-lg'>Skills</h1>
            <div className='border-t-2  border-blue-600 w-20 '></div>
        </div>

        <div>
            <ul className='flex flex-col gap-1'>
                <li className='hover:underline hover:text-blue-600 '>HTML&CSS</li>
                <li className='hover:underline hover:text-blue-600 '>JavaScript</li>
                <li className='hover:underline hover:text-blue-600 '>React.js</li>
                <li className='hover:underline hover:text-blue-600 '>PHP</li>
                <li className='hover:underline hover:text-blue-600 '>Laravel</li>
            </ul>
        </div>
    </div>


    <div>

        <div className='mb-2'>
            <h1 className='font-bold text-lg'>Resources</h1>
            <div className='border-t-2  border-blue-600 w-20 '></div>
        </div>

        <div>
            <ul className='flex flex-col gap-1'>
                <li className='hover:underline hover:text-blue-600 '><a href="https://github.com/toluwase-hub" target="_blank" rel='noreferrer'>GitHub</a></li>
                <li className='hover:underline hover:text-blue-600 '>Dribble</li>
                <li className='hover:underline hover:text-blue-600 '>CodePen</li>
                <li className='hover:underline hover:text-blue-600 '>LinkeDin</li>
            </ul>
        </div>
    </div>
    

    <div>

        <div className='mb-2'>
            <h1 className='font-bold text-lg'>Connect</h1>
            <div className='border-t-2  border-blue-600 w-20 '></div>
        </div>

        <div>
            <ul className='flex flex-col gap-1'>
                <li className='hover:underline hover:text-blue-600 '>Twitter</li>
                <li className='hover:underline hover:text-blue-600 '>Instagram</li>
                <li className='hover:underline hover:text-blue-600 '>Tiktok</li>
                <li className='hover:underline hover:text-blue-600 '>Facebook</li>
                <li className='hover:underline hover:text-blue-600 '><a href={whatsappurl}>WhatsApp</a></li>

            </ul>
        </div>
    </div>


    </div>

    <h1 className='text-center font-light text-sm relative pt-5'>
        © 2025 - {new Date().getFullYear()} <span>Tee Website Dev</span>. All rights reserved.
    </h1>

    </div>
  )
}

export default Footer
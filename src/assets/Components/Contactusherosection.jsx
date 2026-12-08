import React, { useEffect } from 'react'
import { MdOutlineMail } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { MdCleaningServices } from "react-icons/md";
import { FiPhoneCall } from "react-icons/fi";
import ScrollReveal from 'scrollreveal';
import TextType from "./TextType";

const Contactusherosection = () => {

     // chat us on whatsapp link
     const PhoneNumber = "+2349043933210";
  const message =
    "Hello, Dev%20Tee%20i%20came%20across%20Your%20Portfolio%20and%20wanted%20reach%20out!";
  const whatsappurl = `https://wa.me/${PhoneNumber}?text=${message}`;

//   chatus on email link

    const emailaddress = "Olaniyitoluwase799@gmail.com";
    const subject = "Hello Dev Tee";

    const mailtolink = `mailto:${emailaddress}?subject=${subject}`;

     useEffect(() => {
          ScrollReveal().reveal(".reveal", {
            distance: "50px",
            duration: 500,
            easing: "ease-out",
            origin: "left",
            interval: 600,
            reset: false,
          });
        }, []);


  return (
    <>
    <div id="gotocontact" className='relative   '> 

    <img src="/images/fixedbackgroundpics.jpg" className=' w-screen h-screen object-cover' alt="" />
   
     <div className="absolute inset-0 bg-linear-to-r/hsl from-black to-blue-100/50"></div>
      <div className="contains absolute inset-0   items-center   flex justify-between    gap-20 text-white leading-relaxed">
            <div className='mt-8 reveal'>
            <h1 className='text-6xl font-medium lg:text-7xl lg:font-bold' >CONTACT TEE  <span className='italic text-blue-600 font-extrabold '>WEBSITE <br /></span> DEV </h1>
            <h5 className='text-xl lg:text-2xl py-3'>
              <TextType
                text={[
                  "Reach Out For Inquiries Or Support.",
                ]}
                typingSpeed={155}
                pauseDuration={1500}
                showCursor
                cursorCharacter="_"
                texts={[
                  "Welcome to React Bits! Good to see you!",
                  "Build some amazing experiences!",
                ]}
                deletingSpeed={85}
                variableSpeedEnabled
                variableSpeedMin={140}
                variableSpeedMax={225}
                cursorBlinkDuration={0.5}
              />
                {/* Reach Out For Inquiries Or Support. */}
            </h5>

<div className='flex  gap-5 mt-4 lg:mt-8'>
                   <a href={mailtolink}><button className=' p-2 px-4 py-3 rounded-md bg-blue-600 font-bold '><span className='flex items-center gap-2'>
                        <span><MdOutlineMail /></span><span>Email</span>
                        </span></button>
                        </a>
                    <a href={whatsappurl} ><button className='px-4 bg-green-600 p-2 py-3 rounded-md font-bold'><span  className='flex items-center gap-2'>
                        <span><FaWhatsapp /></span>Whatsapp<span></span>
                        </span></button>
                        </a>
                </div>
            </div>
            {/* <div className='hidden relative lg:flex animate-pulse'>
               <div className="w-6 h-6 bg-red-600 rounded-full  absolute -right-1 -top-1"></div>
            <div className="w-6 h-6 bg-blue-600 rounded-full  absolute -left-1 -bottom-1"></div>
                <img src="/images/subheropic.jpg" className='w-150 h-80 rounded-2xl object-cover' alt="" />
            </div> */}
      </div>
      </div>
    </>
  )
}

export default Contactusherosection
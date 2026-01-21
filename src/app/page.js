import React from 'react'
import { FaFacebookSquare } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

function page() {
  return (
    <div className='bg-[#04091B] text-white h-screen'>
      {/* Section 1 */}
      <div className='flex justify-between py-[20px] px-[20px] '>
        <h1 className='text-[20px] font-bold'>Next JS</h1>
        <button className='bg-blue-400 px-[70px] rounded-2xl hover:bg-blue-300'>
          CV
        </button>
      </div>

      {/* Section 2 */}
      <div className='w-[50%] m-auto text-center flex flex-col items-center justify-center gap-2.5'>
        <h1 className='text-blue-300 font-serif text-2xl'>Muhammad Ali</h1>
        <h3 className='text-[15px]'>Graphic Designer</h3>
        <p className='text-blue-300 text-[10px]'>I am a creative graphic designer with a strong eye for detail and a passion for designing clean, impactful visuals that communicate ideas effectively. I specialize in branding, social media graphics, and marketing materials, with a focus on creating visually engaging designs that not only look good but also serve a clear purpose and deliver results.</p>

        <div className='flex gap-[100px] mt-[20px] mb-[30px]' >
          <span><FaFacebookSquare /></span>
          <span><FaYoutube /></span>
          <span><FaLinkedin /></span>
        </div>
        <img 
          src='img1.jpg' 
          alt=''
          className='h-[150px] w-[150px] rounded-full'
        />

        </div>
        {/* Section 3 */}
        <div className=' py-[20px] px-[20px] font-serif gap-6x ' >
          <h1 className='text-[20px] font-bold'>Services I Offer</h1>
          <p className='text-[15px]'>I provide professional graphic design services that bring ideas to life through visually compelling and creative designs. Whether it’s designing logos, social media graphics, flyers, banners, posters, or complete branding materials, I focus on creating unique visuals that reflect your brand identity and engage your audience. My goal is to deliver high-quality, modern, and professional designs that not only look great but also communicate your message effectively, helping your business or project stand out in a crowded market. With attention to detail, creativity, and a commitment to client satisfaction, I ensure every design is tailored to your needs and leaves a lasting impression.</p>
        </div>

        <div className='flex justify-between mt-4 gap-[50px] px-[100px] bg-[#04091B]'>
          <div className='bg-white rounded-2xl w-[30%] h-[300px]'>hwdhdh</div>
          <div className='bg-white rounded-2xl w-[30%] h-[300px]'>hwdhdh</div>
          <div className='bg-white rounded-2xl w-[30%] h-[300px]'>hwdhdh</div>



        </div>




    </div>
  )
}

export default page
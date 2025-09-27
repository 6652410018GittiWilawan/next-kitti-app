import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { 
  faHouse, faUser, faBook, faBars, faBriefcase, faCode, faComment 
} from '@fortawesome/free-solid-svg-icons';

import { 
  faFacebookF, faXTwitter, faInstagram, faLinkedinIn, faGoogle
} from '@fortawesome/free-brands-svg-icons';

import profileImage from '/profile.png'; 

const sidebarItems = [
  { icon: faHouse, href: '/', label: 'Home',  },
  { icon: faUser, href: '/aboutme', label: 'Aboutme' },
  { icon: faBook, href: '/exduexp', label: 'Expierence',isActive: true },
  { icon: faBars, href: '/spec', label: 'Specializations' },
  { icon: faBriefcase, href: '/projects', label: 'Projects' },
  { icon: faCode, href: '/skills', label: 'Skills' },
  { icon: faComment, href: '/contactme', label: 'Contact' },
];

const socialItems = [
  { icon: faFacebookF, href: 'https://facebook.com/maibork' },
  { icon: faXTwitter, href: 'https://twitter.com/mailen' },
  { icon: faInstagram, href: 'https://instagram.com/maibork' },
  { icon: faLinkedinIn, href: 'https://linkedin.com/in/Idontplaythis' },
  { icon: faGoogle, href: 'mailto:maibork@gmail.com' },
];


export default function HomePage() {
  const orangeColor = '#FF6A00'; 

  return (
    <div className="min-h-screen bg-black text-white p-8 relative">

      <div className="fixed right-8 top-1/2 -translate-y-1/2 p-2 bg-transparent">
        <nav className="flex flex-col space-y-3">
          {sidebarItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className={`
                p-3 rounded-full text-xl shadow-md transition duration-300 
                ${item.isActive 
                  ? 'bg-white text-pink-600'
                  : 'text-gray-400 hover:text-white'}
              `}
              title={item.label}
            >
              <FontAwesomeIcon icon={item.icon} />
            </Link>
          ))}
        </nav>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row space-y-10 lg:space-y-0 lg:space-x-12 pt-10">

        <div className='w-full lg:w-1/3 p-6 bg-[#222222] rounded-2xl border-2 border-[#FF6A00]'>
          <div className='text-left mb-4 text-3xl font-bold'>
              <span style={{ color: orangeColor }}>K</span>
              <span className='text-white'>itti Wilawan</span>
          </div>

          <div className='w-full rounded-lg p-1  '> 
              <Image 
                className='w-full h-auto rounded-md'
                src="/profile.png"
                alt="Kitti Profile"
                width={300} 
                height={300} 
                style={{ objectFit: 'cover' }} 
                priority
              />
          </div>

          <div className="text-center mt-4 mb-6">
            <p className='text-white text-lg'>
              STU ID: 6652410018
            </p>
            <p className='text-gray-400 text-base'>
              Fullstack Web Developer
            </p>
          </div>

          <div className='flex justify-around space-x-2 pb-4'>
            {socialItems.map((item, index) => (
                <Link 
                    key={index} 
                    href={item.href} 
                    className="text-white hover:text-gray-400 transition duration-300"
                    target="_blank" 
                    rel="noopener noreferrer"
                >
                    <FontAwesomeIcon icon={item.icon} size="2x" />
                </Link>
            ))}
          </div>

          <Link 
              href="/contact" 
              className='w-full block text-center mt-4 py-3 bg-[#FF6A00] hover:bg-[#E05C00] text-white font-bold text-lg rounded-lg transition duration-300'
          >
              HIRE ME !
          </Link>         
        </div>
{/* อันนี้เนื้อหาข้่างในนะ Baby */}
        <div className="w-full lg:w-2/3 pt-10">
            <h2 className="text-4xl font-light">
                <h1 className='font-extrabold'>                   Education &
                <span style={{ color: orangeColor }}> Experience</span></h1>
            </h2>
            <br/>
            <h1 className="text-2xl font-extrabold mt-4 leading-tight">
                <span style={{ color: orangeColor }}>2022-Present</span>
            </h1>
                   <div>
            <h3 className={`text-xl font-bold `}>
                UI/UX Designer
            </h3>
            <p className={`text-lg text-gray-700 ml-4 `} >
                Freelance
            </p>
            <h3 className={`text-xl font-bold `}>
                Fullstack Web Developer
            </h3>
            <p className={`text-lg text-gray-700 ml-4`} >
                Freelance
            </p>
            <br />
            <h3 className={`text-xl text-gray-700 `}>
                2022-2025
            </h3>
            <h3 className={`text-xl font-bold `}>
                Bachelor Degree in Technology Digital and Innovation
            </h3>
            <p className={`text-lg text-gray-700 `} >
                Southeast Asia University
            </p>
            <br />
            <h3 className={`text-xl text-gray-700 `}>
                2016-2021
            </h3>
            <h3 className={`text-xl font-bold `}>
                High school 
            </h3>
            <h3 className={`text-xl text-gray-700 `}>
                Sarasas Witaed Bangbon School
            </h3>
        </div>
        </div>
      </div>
    </div>
  );
}
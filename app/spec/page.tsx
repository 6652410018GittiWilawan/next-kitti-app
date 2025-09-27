import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { 
  faHouse, faUser, faBook, faBars, faBriefcase, faCode, faComment , faLaptop, faPaintBrush, faImage
} from '@fortawesome/free-solid-svg-icons';

import { 
  faFacebookF, faXTwitter, faInstagram, faLinkedinIn, faGoogle
} from '@fortawesome/free-brands-svg-icons';

import profileImage from '/profile.png'; 

const sidebarItems = [
  { icon: faHouse, href: '/', label: 'Home',  },
  { icon: faUser, href: '/aboutme', label: 'Aboutme' },
  { icon: faBook, href: '/exduexp', label: 'Expierence' },
  { icon: faBars, href: '/spec', label: 'Specializations',isActive: true },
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <h2 className="text-4xl font-light">
                <h1 className='font-extrabold'> My
                <span style={{ color: orangeColor }}> Specializations</span></h1>
            </h2>
            <br/>
            <div 
                className="relative p-8 rounded-xl border-2 shadow-lg h-full" 
                style={{ borderColor: orangeColor, backgroundColor: '#222222' }} 
            >
                <div className="absolute top-8 right-8 text-3xl" style={{ color: orangeColor }}> 
                    <FontAwesomeIcon icon={faLaptop} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                    Front-end developer
                </h3>
                <p className="text-lg text-gray-400 leading-relaxed">
                    Front-end is where I weave code and creativity to shape captivating and user-centric digital experiences.
                </p>
            </div>
            <div 
                className="relative p-8 rounded-xl border-2 shadow-lg h-full" 
                style={{ borderColor: orangeColor, backgroundColor: '#222222' }} 
            >
                <div className="absolute top-8 right-8 text-3xl" style={{ color: orangeColor }}> 
                    <FontAwesomeIcon icon={faPaintBrush} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                    UI/UX Designer
                </h3>
                <p className="text-lg text-gray-400 leading-relaxed">
                    UI/UX design is my palette for blending art and user psychology into seamless and delightful interactions.
                </p>
            </div>

            <div 
                className="relative p-8 rounded-xl border-2 shadow-lg h-full" 
                style={{ borderColor: orangeColor, backgroundColor: '#222222' }} 
            >

                <div className="absolute top-8 right-8 text-3xl" style={{ color: orangeColor }}> 
                    <FontAwesomeIcon icon={faImage} />
                </div>
           
                <h3 className="text-2xl font-bold text-white mb-3">
                    Graphic designer
                </h3>
            
                <p className="text-lg text-gray-400 leading-relaxed">
                    As a graphic designer, I transform ideas into visually striking and impactful designs.
                </p>
            </div>

          </div> 
        </div>
        </div>
  );
}
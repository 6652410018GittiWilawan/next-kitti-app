import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { 
  faHouse, faUser, faBookOpen, faBars, faBriefcase, faCode, faEnvelope 
} from '@fortawesome/free-solid-svg-icons';

import { 
  faFacebookF, faXTwitter, faInstagram, faLinkedinIn, faGoogle
} from '@fortawesome/free-brands-svg-icons';

import profileImage from '/profile.png'; 

const sidebarItems = [
  { icon: faHouse, href: '/', label: 'Home',  },
  { icon: faUser, href: '/aboutme', label: 'Aboutme'},
  { icon: faBookOpen, href: '/exduexp', label: 'Expierence' },
  { icon: faBars, href: '/spec', label: 'Specializations' },
  { icon: faBriefcase, href: '/projects', label: 'Projects' },
  { icon: faCode, href: '/skills', label: 'Skills' },
  { icon: faEnvelope, href: '/contactme', label: 'Contact',isActive: true  },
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
  const inputBorderColor = '#444444'; 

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

          <div className='w-full rounded-lg p-1  '> 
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
            <h1 className="text-5xl font-bold mb-2">
                Contact <span style={{ color: orangeColor }}>Me</span>
            </h1>
            <p className="text-xl text-gray-400 mb-10">
                Lets get in touch!
            </p>
            <form className="space-y-8">                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-400">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            className={`mt-1 block w-full bg-transparent border-0 border-b-2 text-white focus:ring-0 focus:border-white focus:border-b-2 py-2`}
                            style={{ borderColor: inputBorderColor }}
                        />
                    </div>
                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-400">
                            Phone
                        </label>
                        <input
                            type="tel"
                            id="phone"
                            className={`mt-1 block w-full bg-transparent border-0 border-b-2 text-white focus:ring-0 focus:border-white focus:border-b-2 py-2`}
                            style={{ borderColor: inputBorderColor }}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4"> 
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-400">
                            Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            className={`mt-1 block w-full bg-transparent border-0 border-b-2 text-white focus:ring-0 focus:border-white focus:border-b-2 py-2`}
                            style={{ borderColor: inputBorderColor }}
                        />
                    </div>
                    <div>
                        <label htmlFor="address" className="block text-sm font-medium text-gray-400">
                            Adress
                        </label>
                        <input
                            type="text"
                            id="address"
                            className={`mt-1 block w-full bg-transparent border-0 border-b-2 text-white focus:ring-0 focus:border-white focus:border-b-2 py-2`}
                            style={{ borderColor: inputBorderColor }}
                        />
                    </div>
                </div>

                <div className="pt-4">
                    <label htmlFor="content" className="block text-lg font-medium" style={{ color: orangeColor }}>
                        Content
                    </label>
                    <textarea
                        id="content"
                        rows={5}
                        className={`mt-2 block w-full bg-transparent border-0 border-b-2 text-white focus:ring-0 focus:border-white focus:border-b-2 py-2 resize-none`} 
                        style={{ borderColor: inputBorderColor }}
                    ></textarea>
                </div>

                <div className="space-y-6 pt-4">
                    
                    <div className="flex items-center">
                        <input
                            id="newsletter"
                            type="checkbox"
                            className="h-4 w-4 bg-transparent border-gray-500 rounded focus:ring-0"
                            style={{ borderColor: inputBorderColor, color: orangeColor }}
                        />
                        <label htmlFor="newsletter" className="ml-2 block text-sm text-gray-400">
                            I would like to receive the newsletter.
                        </label>
                    </div>
                    
                    <button
                        type="submit"
                        className="w-full md:w-1/2 lg:w-1/3 py-3 rounded-lg text-lg font-bold transition duration-300"
                        style={{ backgroundColor: orangeColor, color: 'white' }}
                    >
                        Submit
                    </button>
                </div>
            </form>
{/* Pray for Point */}
        </div>
      </div>
    </div>
  );
}
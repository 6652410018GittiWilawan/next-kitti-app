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
  { icon: faUser, href: '/aboutme', label: 'Aboutme',isActive: true },
  { icon: faBook, href: '/exduexp', label: 'Expierence' },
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
                About <span style={{ color: orangeColor }} className="font-semibold">Me</span>
            </h2>
            <h1 className="text-5xl font-extrabold mt-4 leading-tight">
                I full fulfillment in blending <br />
                visual design with the power of<br />
                coding to create meaningful <br/>
                experiences.
            </h1>
            <p className="text-gray-400 mt-6 max-w-xl">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro dolore sed delectus cupiditate quae quod! Nemo reprehenderit, vitae unde nam fuga cum a cumque? Quo doloremque magnam facere corporis quae nihil atque ea quod culpa inventore modi vel asperiores, ratione harum molestiae at labore quia quibusdam repellendus, vitae perferendis mollitia ducimus laboriosam assumenda. Voluptas, quibusdam ducimus? Laboriosam fuga minima quae eligendi? Expedita, ratione amet consequatur obcaecati, nemo ullam tenetur earum illum quos repellat tempora iusto fugiat asperiores minima eius eligendi maxime. Est dicta itaque quibusdam tempore reprehenderit eligendi corrupti, ab vero consequuntur libero animi excepturi id atque fugit doloribus tempora accusantium consectetur nesciunt explicabo nobis repudiandae. Explicabo culpa molestias similique labore a ullam placeat, cum iure asperiores minima quos amet aliquam doloribus quis, velit exercitationem consequuntur ducimus laboriosam fugiat corrupti architecto, possimus recusandae quisquam. Praesentium voluptatem expedita esse suscipit iure, vero doloremque dicta. Blanditiis tempore modi quidem pariatur ex veritatis ullam. Ab, sint architecto perferendis totam, consequuntur minus enim blanditiis velit eum autem, eos eveniet? Iste eligendi similique harum esse neque, ab quasi ullam id expedita saepe minus voluptatum tempore voluptatem alias quod laudantium assumenda. Placeat perspiciatis possimus officia quisquam blanditiis adipisci eos iure laudantium quasi, omnis delectus voluptatibus fugiat.
           </p>
        </div>
      </div>
    </div>
  );
}
import React, {useState} from 'react';
import {Link, NavLink} from 'react-router-dom';
import {FaShoppingBag} from 'react-icons/fa';
import {IoMenu} from 'react-icons/io5';
import { MdClose } from "react-icons/md";


const Items = [
  {path: '/', label: 'Furniture'},
  {path: '/shop', label: 'Shop'},
  {path: '/about', label: 'About Us'},
  {path: '/contact', label: 'Contact'},
];

const NavItems = (toggleMenu) => {
  return (
    <ul className="flex md:flex-row flex-col items-center md:space-x-8 gap-8">
      {Items.map((items, index) => (
        <li key={index} onClick={toggleMenu}>
          <NavLink
            to={items.path}
          className={({ isActive }) =>
                      isActive
                        ? "text-amber-500"
                        
                        : ""
                    }   >
            {items.label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
};

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(prevState => !prevState);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition duration-300 ease-in-out text-white`}>
      <nav className="max-w-screen-2xl container  mx-auto flex justify-between items-center py-6 px-4">
        {/*logo */}
        <Link to='/' className="font-bold">
          Logo
        </Link>
        {/* hamburger menu for mobile */}

        <div
          onClick={toggleMenu}
          className="md:hidden text-xl cursor-pointer hover:text-orange-300">
          {isMenuOpen ? null : <IoMenu /> }
        </div>

        {/* desktop menu items */}
        <div className="hidden md:flex">
          <NavItems  />
        </div>


      {/* mobile menu items */}

      <div className={`fixed top-0 left-0 w-full h-screen bg-black opacity-80 flex
        flex-col items-center justify-center space-y-8 text-white transition-transform
        transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}  md:hidden`}>
        <div className=' absolute top-6 right-12 text-xl   cursor-pointer' onClick={toggleMenu}>
          <MdClose />

        </div>
        <NavItems toggleMenu = {toggleMenu}/>
      </div>




        {/* cart */}
        <div className="hidden md:block cursor-pointer relative">
          <FaShoppingBag className="text-xl" />
          <sup className="absolute -right-3 top-0 bg-orange-300 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs">
            0
          </sup>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

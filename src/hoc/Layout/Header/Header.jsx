import React, { useState } from 'react'
import classes from './Header.module.css'
import Logo from '../../../components/Navigations/Logo/Logo'
import Navlinks from '../../../components/Navigations/Navlinks/Navigation'
import Hamburger_menu from '../../../components/Navigations/Hamburger_menu/Hamburger_menu'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div>
      <header className={classes.header}>
          <Logo />
          <Navlinks isOpen={isMenuOpen} closeMenu={() => setIsMenuOpen(false)} />
          <Hamburger_menu onClick={toggleMenu} />
      </header>
    </div>
  )
}

export default Header
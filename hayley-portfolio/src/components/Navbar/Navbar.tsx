import { useState, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';

import ThemeToggle from '../ThemeToggle/ThemeToggle';
import NavigationMenu from '../NavigationMenu/NavigationMenu';

import styles from './Navbar.module.css';

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);
    const menuButtonRef = useRef<HTMLButtonElement>(null);

    const closeMenu = useCallback(() => {
        setMenuOpen(false);
    }, []);

    const toggleMenu = () => {
        setMenuOpen(previous => !previous);
    };

    return (
        <>
            <header className={styles.navbar}>
                <Link
                    to="/"
                    className={styles.brand}
                    onClick={closeMenu}
                >
                    <strong>Hayley Busuttil.</strong>
                    <span>Creative Developer</span>
                </Link>

                <div className={styles.actions}>

                    <ThemeToggle />
                    <button
                        id="menu-toggle"
                        ref={menuButtonRef}
                        type="button"
                        className={`
                            ${styles.menuToggle}
                            ${menuOpen ? styles.menuOpen : ''}
                        `}
                        onClick={toggleMenu}
                        aria-expanded={menuOpen}
                        aria-controls="editorial-menu"
                    >

                        <span>
                            {menuOpen ? 'Close' : 'Menu'}
                        </span>

                        <span
                            className={styles.menuLines}
                            aria-hidden="true"
                        >
                            <i />
                            <i />
                        </span>
                    </button>
                </div>
            </header>

            <NavigationMenu
                isOpen={menuOpen}
                onClose={closeMenu}
            />
        </>
    );
}

export default Navbar;
import { useState, useCallback, useRef } from "react";
import { Link } from "react-router-dom";

import ThemeToggle from "../ThemeToggle/ThemeToggle";
import NavigationMenu from "../NavigationMenu/NavigationMenu";

import styles from "./Navbar.module.css";
import { useAppSelector } from "../../store/hooks";
import logoLight from "../../assets/images/Logo_light.png";
import logoDark from "../../assets/images/Logo_dark.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);
  const closeMenuAndRestoreFocus = useCallback(() => {
    setMenuOpen(false);
    requestAnimationFrame(() => menuToggleRef.current?.focus());
  }, []);

  const toggleMenu = () => {
    setMenuOpen((previous) => !previous);
  };

  const theme = useAppSelector((state) => state.theme.mode);

  return (
    <>
      <header className={styles.navbar}>
        <Link to="/" className={styles.brand} onClick={closeMenu}>
          <img
            src={theme === "dark" ? logoDark : logoLight}
            alt="Hayley Busuttil — Home"
            className={styles.logo}
          />
        </Link>

        <div className={styles.actions}>
          <ThemeToggle />
          <button
            ref={menuToggleRef}
            id="menu-toggle"
            type="button"
            className={`
                            ${styles.menuToggle}
                            ${menuOpen ? styles.menuOpen : ""}
                        `}
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-controls="editorial-menu"
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>

            <span className={styles.menuLines} aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      <NavigationMenu
        isOpen={menuOpen}
        onClose={closeMenu}
        onEscape={closeMenuAndRestoreFocus}
      />
    </>
  );
}

export default Navbar;

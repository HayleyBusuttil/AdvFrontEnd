import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';

import { NavLink } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

import { navigationItems } from '../../data/navigation';

import styles from './NavigationMenu.module.css';

interface NavigationMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

function NavigationMenu({
    isOpen,
    onClose
}: NavigationMenuProps) {

    const menuRef = useRef<HTMLElement>(null);

    useEffect(() => {

        if (!isOpen) return;

        const handleKeyDown = (event: KeyboardEvent) => {

            if (event.key === 'Escape') {
                onClose();
            }

        };

        const handleOutsideClick = (event: PointerEvent) => {

            const target = event.target as Node;

            const menuButton = document.getElementById(
                'menu-toggle'
            );

            if (
                !menuRef.current?.contains(target) &&
                !menuButton?.contains(target)
            ) {
                onClose();
            }

        };

        document.addEventListener(
            'keydown',
            handleKeyDown
        );

        document.addEventListener(
            'pointerdown',
            handleOutsideClick
        );

        return () => {

            document.removeEventListener(
                'keydown',
                handleKeyDown
            );

            document.removeEventListener(
                'pointerdown',
                handleOutsideClick
            );

        };

    }, [isOpen, onClose]);

    return (
        <nav
            ref={menuRef}
            id="editorial-menu"
            aria-label="Main navigation"
            inert={!isOpen}
            className={`
                ${styles.menu}
                ${isOpen ? styles.open : ''}
            `}
        >

            <div className={styles.header}>
                EXPLORE / INDEX
            </div>

            <div className={styles.links}>

                {navigationItems.map((item, index) => (

                    <NavLink
                        key={item.id}
                        to={item.path}
                        end={item.path === '/'}
                        onClick={onClose}
                        className={({ isActive }) =>
                            isActive ? styles.active : ''
                        }
                        style={{
                            '--item-index': index
                        } as CSSProperties}
                    >

                        <span className={styles.number}>
                            {String(index + 1).padStart(2, '0')}
                        </span>

                        <span className={styles.label}>
                            {item.label}
                        </span>

                        <ArrowUpRight
                            size={18}
                            className={styles.arrow}
                            aria-hidden="true"
                        />

                    </NavLink>

                ))}

            </div>

            <div className={styles.footer}>
                HB. / PORTFOLIO 2026
            </div>

        </nav>
    );
}

export default NavigationMenu;
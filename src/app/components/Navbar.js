'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CART_EVENT, getStoredCartCount } from '../lib/cart';
import {
  Drawer,
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Divider,
} from '@mui/material';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import HomeIcon from '@mui/icons-material/Home';
import ContactMailIcon from '@mui/icons-material/ContactMail';
import HelpIcon from '@mui/icons-material/Help';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import NoteIcon from '@mui/icons-material/Note';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import styles from './Navbar.module.css';

const navLinks = [
  { href: '/materials', label: 'Materiais' },
  { href: '/precos', label: 'Preços' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contacto', label: 'Contacto' },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    setCartCount(getStoredCartCount());
    const handleUpdate = (e) => {
      setCartCount(typeof e?.detail?.count === 'number' ? e.detail.count : getStoredCartCount());
    };
    window.addEventListener(CART_EVENT, handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener(CART_EVENT, handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <nav className={styles.nav} role="navigation">
      <div className={styles.inner}>
        {/* Left: Desktop links / Mobile menu trigger */}
        <div className={styles.leftSection}>
          <div className={styles.extensionLinks}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${styles.navLink} ${
                  pathname === link.href ? styles.navLinkActive : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className={styles.smallMenu}>
            <button
              onClick={toggleMenu}
              className={styles.menuButton}
              aria-label="Abrir menu"
            >
              {isMenuOpen ? (
                <CloseIcon fontSize="small" />
              ) : (
                <MenuIcon fontSize="small" />
              )}
            </button>
          </div>
        </div>

        {/* Center: Logo */}
        <div>
          <Link href="/" className={styles.logoLink}>
            <Image
              src="/surdlogo.png"
              alt="SURD Logo"
              width={36}
              height={40}
              style={{ objectFit: 'contain' }}
              priority
            />
          </Link>
        </div>

        {/* Right: Cart CTA */}
        <div className={styles.rightSection}>
          <Link href="/payment" className={styles.cartButton} aria-label="Comprar">
            <ShoppingCartIcon sx={{ fontSize: 17 }} />
            <span className={styles.cartLabel}>Comprar</span>
            {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
          </Link>
        </div>
      </div>

      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            backgroundColor: '#fafafa',
            borderRight: '1px solid #e4e4e7',
          },
        }}
      >
        <Box
          sx={{ paddingTop: 2 }}
          role="presentation"
          onClick={() => setIsMenuOpen(false)}
        >
          <Box
            sx={{
              padding: '16px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <h3
              style={{
                margin: 0,
                fontFamily: 'var(--font-space-grotesk), sans-serif',
                fontWeight: 700,
                fontSize: '1.1rem',
              }}
            >
              Menu
            </h3>
            <CloseIcon sx={{ fontSize: 20, color: '#52525b' }} />
          </Box>

          <Divider sx={{ borderColor: '#e4e4e7', mb: 1 }} />

          <List sx={{ px: 1 }}>
            {[
              { href: '/', label: 'Início', icon: <HomeIcon fontSize="small" /> },
              { href: '/materials', label: 'Materiais', icon: <NoteIcon fontSize="small" /> },
              { href: '/precos', label: 'Preços', icon: <AttachMoneyIcon fontSize="small" /> },
              { href: '/faq', label: 'FAQ', icon: <HelpIcon fontSize="small" /> },
              { href: '/contacto', label: 'Contacto', icon: <ContactMailIcon fontSize="small" /> },
            ].map((item) => (
              <ListItem key={item.href} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  component={Link}
                  href={item.href}
                  selected={pathname === item.href}
                  sx={{
                    borderRadius: '10px',
                    '&.Mui-selected': {
                      backgroundColor: 'rgba(22, 163, 74, 0.1)',
                      color: '#0a0a0b',
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 38, color: '#0a0a0b' }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{ fontWeight: 600, fontSize: '0.95rem' }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Divider sx={{ borderColor: '#e4e4e7', my: 1.5 }} />

          <Box sx={{ px: 2 }}>
            <Link
              href="/payment"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '12px 16px',
                borderRadius: '999px',
                backgroundColor: '#0a0a0b',
                color: '#ffffff',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '0.9rem',
              }}
            >
              <ShoppingCartIcon sx={{ fontSize: 18 }} />
              <span>Comprar</span>
            </Link>
          </Box>
        </Box>
      </Drawer>
    </nav>
  );
};

export default Navbar;

import Link from "next/link";
import React, { useState } from "react";
import Logo from "@/assets/logo.svg";
import Image from "next/image";
import styles from "./header.module.scss";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <header className={styles.header_wrapper}>
        <div className="container">
          <div className={styles.header}>
            <Link href="/" className={styles.logo}>
              <Image src={Logo} width={184.66} height={58} alt="logo" />
            </Link>
            <nav className={styles.navDesktop}>
              <Link href="#home">Home</Link>
              <Link href="#about">About Us</Link>
              <Link href="#services">Our Services</Link>
              <Link href="#pricing">Pricing</Link>
              <Link href="#faq">FAQ</Link>
            </nav>
            <div className={styles.button_group}>
              <Link href="#why-choose-us" className={styles.navButton}>
                Why Choose Us
              </Link>
              <Link
                href="#contact"
                className={`${styles.navButton} ${styles.contact}`}
              >
                Contact
              </Link>
              <button
                className={styles.navToggle}
                onClick={() => setIsOpen((prev) => !prev)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="#000000"
                  width="32px"
                  height="32px"
                  viewBox="0 0 32 32"
                >
                  <path d="M 4 7 L 4 9 L 28 9 L 28 7 Z M 4 15 L 4 17 L 28 17 L 28 15 Z M 4 23 L 4 25 L 28 25 L 28 23 Z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>
      <nav className={`${styles.navMobile} ${isOpen && styles.active}`}>
        <Link href="#home">Home</Link>
        <Link href="#about">About Us</Link>
        <Link href="#services">Our Services</Link>
        <Link href="#pricing">Pricing</Link>
        <Link href="#faq">FAQ</Link>
        <Link href="#why-choose-us">Why Choose Us</Link>
        <Link href="#contact">Contact</Link>
      </nav>
    </>
  );
};

export default Header;

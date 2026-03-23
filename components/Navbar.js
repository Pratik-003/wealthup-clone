'use client';

import React from 'react';
import styled from 'styled-components';
const LOGO_SRC = "/logo.png";



const NavbarContainer = styled.nav`
  width: 100%;
  max-width: 1440px;
  height: 100px; /* Exact from Figma */
  margin: 0 auto; /* Centers it */

  background: #CFE6F733; 
  backdrop-filter: blur(30px);
  -webkit-backdrop-filter: blur(30px); 
  border-bottom-right-radius: 20px;
  border-bottom-left-radius: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  padding: 0 100px; 
  box-sizing: border-box;
`;

const LogoImage = styled.img`
  height: 30px; 
  object-fit: contain;
  filter: invert(1) opacity(0.7); 
`;

const LoginButton = styled.button`
  background: #e8f1fc;
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 50px;
  padding: 12px 35px;
  font-size: 16px;
  font-weight: 500;
  color: #1a2a47;
  cursor: pointer;
  transition: all 0.2s ease;
  
  box-shadow: -4px -4px 10px rgba(255, 255, 255, 0.9), 4px 4px 15px rgba(170, 195, 230, 0.6);
  
  &:hover {
    box-shadow: -2px -2px 5px rgba(255, 255, 255, 0.9), 2px 2px 8px rgba(170, 195, 230, 0.6);
    transform: translateY(1px);
  }
`;

export default function Navbar() {
  return (
    <NavbarContainer>
      <LogoImage src={LOGO_SRC} alt="Wealthup Logo" />
      <LoginButton>Login</LoginButton>
    </NavbarContainer>
  );
}
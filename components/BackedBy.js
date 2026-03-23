'use client';
import React from 'react';
import styled from 'styled-components';
const REG_AGENT_SRC = "/register agent.png"; 
const DPIIT_SRC = "/dpiit.png";
const NVIDIA_SRC = "/nvidia.png";
const RAZORPAY_SRC = "/razorpay.png";
const AMFI_SRC = "/amfi.png";
const WADHWANI_SRC = "/wadhani.png";


const BackedContainer = styled.div`
  width: 1040px; 
  height: 150px; 
  margin: 120px auto 40px auto; 
  
  background: rgba(215, 235, 255, 0.4); 
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.6);
  box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.02);
  
  display: flex;
  align-items: center;
  justify-content: center;
`;

const InnerWrapper = styled.div`
  width: 924px; 
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 25px; 
`;

const Title = styled.h3`
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  font-size: 16px;
  color: #294F7C; 
  text-align: center;
  margin: 0;
  letter-spacing: 0.5px;
`;

const LogosRow = styled.div`
  display: flex;
  justify-content: space-between; 
  align-items: center;
  width: 100%;
`;

const LogoImage = styled.img`
  max-height: 35px; 
  object-fit: contain;
  mix-blend-mode: multiply; 
  opacity: ${props => props.$darken ? '1' : '0.85'};
  filter: ${props => props.$darken ? 'brightness(0.2) contrast(1.2)' : 'none'};
`;

const StartupText = styled.div`
  font-family: 'Urbanist', sans-serif;
  font-weight: 600;
  font-size: 25px;
  color: #ff6000; 
  text-align: center;
  margin-top: -5px; 
`;

export default function BackedBy() {
  return (
    <BackedContainer>
      <InnerWrapper>
        <Title>Backed By</Title>
        <LogosRow>
          <LogoImage src={REG_AGENT_SRC} alt="Registered Agent" $darken />
          
          <LogoImage src={DPIIT_SRC} alt="DPIIT" />
          
          <StartupText>#startupindia</StartupText>
          
          <LogoImage src={NVIDIA_SRC} alt="Nvidia" />
          <LogoImage src={RAZORPAY_SRC} alt="Razorpay" />
          <LogoImage src={AMFI_SRC} alt="AMFI" $darken />
          
          <LogoImage src={WADHWANI_SRC} alt="Wadhwani Foundation" />
        </LogosRow>
      </InnerWrapper>
    </BackedContainer>
  );
}
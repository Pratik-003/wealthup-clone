'use client';

import React from 'react';
import styled from 'styled-components';
const BACKGROUND_SRC = "/backgound.png"; 



const BannerContainer = styled.div`
  width: 1040px;
  margin: 60px auto 100px auto; 
  position: relative;
  overflow: hidden; 
  background-color: #E8F2FA; 
  background-image: url('${BACKGROUND_SRC}');
  background-size: cover; /* Ensures the pattern covers the whole box */
  background-position: center;
  background-repeat: no-repeat;
  
  border-radius: 60px; 
  border: 1px solid rgba(255, 255, 255, 0.7);
  box-shadow: 0px 10px 30px rgba(41, 79, 124, 0.05);
  
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 50px 70px;
`;

const GlowBlob = styled.div`
  position: absolute;
  width: 485px;
  height: 246px;
  top: -32px;
  left: -20px;
  border-radius: 50%; 
  background: #4A90E233; 
  filter: blur(64px); 
  z-index: 0;
`;

const ContentWrapper = styled.div`
  position: relative;
  z-index: 1; 
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Title = styled.h2`
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  font-size: 40px;
  color: #294F7C;
  margin: 0;
  letter-spacing: -1px;
`;

const Subtitle = styled.p`
  font-family: 'Urbanist', sans-serif;
  font-weight: 400;
  font-size: 18px;
  color: #516583;
  margin: 0;
`;

const CTAButton = styled.button`
  position: relative;
  z-index: 1;
  width: 400px;
  height: 60px;
  border-radius: 30px;
  background: linear-gradient(90deg, #4A90E2 0%, #294F7C 100%);
  border: none;
  
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  color: #FFFFFF;
  font-family: 'Inter', sans-serif;
  font-size: 18px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0px 8px 20px rgba(41, 79, 124, 0.2);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0px 12px 25px rgba(41, 79, 124, 0.3);
  }
`;

const ArrowIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

export default function CTABanner() {
  return (
    <BannerContainer>
      <GlowBlob />
      
      <ContentWrapper>
        <Title>Your Goals Deserve a Plan</Title>
        <Subtitle>Start your personalized investment roadmap in minutes.</Subtitle>
      </ContentWrapper>
      
      <CTAButton>
        Create your investment plan <ArrowIcon />
      </CTAButton>
      
    </BannerContainer>
  );
}
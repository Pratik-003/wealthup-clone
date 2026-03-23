'use client';

import React from 'react';
import styled from 'styled-components';
const MOBILE_IMG_SRC = "/mobile.png"; 


const SectionContainer = styled.div`
  width: 1040px;
  margin: 80px auto; 
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Title = styled.h2`
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  font-size: 36px;
  color: #294F7C;
  margin: 0 0 10px 0;
  text-align: center;
`;

const Subtitle = styled.p`
  font-family: 'Urbanist', sans-serif;
  font-weight: 400;
  font-size: 18px;
  color: #516583;
  margin: 0 0 50px 0;
  text-align: center;
`;

const CardsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
  width: 100%;
`;


const InfoCard = styled.div`
  display: flex;
  width: 100%;
  height: 380px; /* Fixed height to match the design */
  background: white;
  border-radius: 24px;
  border: 1px solid rgba(74, 144, 226, 0.3);
  box-shadow: 0px 10px 30px rgba(41, 79, 124, 0.05);
  overflow: hidden;
  position: relative;


  &::before {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: 50%;
    background: linear-gradient(90deg, rgba(255,255,255,0) 0%, #E3F0FB 40%, #E3F0FB 100%);
    z-index: 0;
  }
`;

const LeftContent = styled.div`
  flex: 1;
  padding: 50px;
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 1; /* Keeps text above the background gradient */
  max-width: 550px;
`;

const RightContent = styled.div`
  flex: 1;
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const IconCircle = styled.div`
  width: 45px;
  height: 45px;
  border-radius: 50%;
  border: 1px solid #294F7C;
  background: #E8F2FA;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #294F7C;
  margin-bottom: 25px;
`;

const CardTitle = styled.h3`
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 22px;
  color: #294F7C;
  margin: 0 0 15px 0;
`;

const CardDescription = styled.p`
  font-family: 'Urbanist', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.6;
  color: #294F7C;
  opacity: 0.85;
  margin: 0;
`;

const ProgressBar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: auto; /* Pushes it to the bottom of the container */
  padding-top: 30px;
`;

const Dash = styled.div`
  height: 6px;
  border-radius: 4px;
  background: ${props => props.$active ? '#3B5A7D' : '#D1E1F4'};
  width: ${props => props.$active ? '120px' : '30px'}; /* Active is much longer */
`;

const MobileImage = styled.img`
  height: 90%;
  object-fit: contain;
  /* Slight tilt to match the image okk */
  transform: rotate(10deg); 
  filter: drop-shadow(-10px 15px 25px rgba(0,0,0,0.15));
`;

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    <line x1="11" y1="8" x2="11" y2="14"></line>
    <line x1="8" y1="11" x2="14" y2="11"></line>
  </svg>
);

const UserCheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="8.5" cy="7" r="4"></circle>
    <polyline points="17 11 19 13 23 9"></polyline>
  </svg>
);

export default function HowItWorks() {
  return (
    <SectionContainer>
      <Title>How it Works?</Title>
      <Subtitle>India's most intelligent investment platform</Subtitle>

      <CardsWrapper>
        

        <InfoCard>
          <LeftContent>
            <IconCircle><SearchIcon /></IconCircle>
            <CardTitle>Define Your Goal</CardTitle>
            <CardDescription>
              Start by defining what you want to achieve whether it's buying a car, travelling, or building long-term wealth. Tell us the goal amount and timeline, and we'll create a personalized investment plan to help you get there.
            </CardDescription>
            
            <ProgressBar>
              <Dash $active />
              <Dash />
              <Dash />
              <Dash />
              <Dash />
            </ProgressBar>
          </LeftContent>
          
          <RightContent>
            <MobileImage src={MOBILE_IMG_SRC} alt="Mobile App Preview" />
          </RightContent>
        </InfoCard>

        <InfoCard>
          <LeftContent>
            <IconCircle><UserCheckIcon /></IconCircle>
            <CardTitle>Setup Your Investment Account</CardTitle>
            <CardDescription>
              Complete a simple and secure account setup with quick KYC verification.<br/><br/>
              This allows you to invest seamlessly through regulated platforms and start building your portfolio.
            </CardDescription>
          </LeftContent>
          <RightContent>
          </RightContent>
        </InfoCard>

      </CardsWrapper>
    </SectionContainer>
  );
}
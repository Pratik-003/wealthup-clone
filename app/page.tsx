'use client';

import React from 'react';
import styled from 'styled-components';
import Navbar from '../components/Navbar';
import HeroText from '../components/HeroText';
import GoalButtons from '../components/GoalButtons';
import CalculatorSection from '../components/CalculatorSection';
import BackedBy from '../components/BackedBy';
import GrowWealth from '../components/GrowWealth'; 
import WhyGrowFaster from '../components/WhyGrowFaster';
import CTABanner from '../components/CTABanner';
import HowItWorks from '../components/HowItWorks';


const PageBackground = styled.div`
  min-height: 100vh;
  background-color: #d4e6fc; 
  background-image: 
    radial-gradient(circle at 15% 15%, rgba(255, 255, 255, 0.5) 0%, transparent 50%),
    radial-gradient(circle at 70% 45%, rgba(0, 120, 255, 0.25) 0%, transparent 70%);
  margin: 0;
  padding: 0;
  overflow-x: hidden;
  display: flex;
  flex-direction: column; 
`;

const MasterBoundingBox = styled.div`
  width: 1040px; 
  height: 578px; 
  margin: 0 auto;
  margin-top: 50px; 
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  position: relative; 
`;

const LeftSide = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%; 
`;

const RightSide = styled.div`
  height: 100%; 
  position: relative;
`;

export default function Home() {
  return (
    <PageBackground>
      <Navbar />
      
      <MasterBoundingBox>
        <LeftSide>
          <HeroText />
          <GoalButtons />
        </LeftSide>
        
        <RightSide>
          <CalculatorSection />
        </RightSide>
      </MasterBoundingBox>
      
      <BackedBy />
      <GrowWealth />
      <WhyGrowFaster />
      <CTABanner />
      <HowItWorks />
      
    </PageBackground>
  );
}
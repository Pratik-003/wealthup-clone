'use client';

import React, { useState } from 'react';
import styled from 'styled-components';


const ICON_CAR_SRC = "/car.png";
const ICON_AERO_SRC = "/aero.png";
const ICON_HOUSE_SRC = "/house.png";


const ButtonsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-top: 25px; 
  
  width: fit-content;
`;

const ButtonCard = styled.div`
  width: 180px; 
  height: 100px; 
  background: rgba(255, 255, 255, 0.4); 
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: 'Urbanist', sans-serif;
  font-weight: 600;
  font-size: 18px;
  color: #294F7C;
  border: ${props => props.$active ? '1px solid #294F7C' : '1px solid rgba(255, 255, 255, 0.8)'};
  box-shadow: ${props => props.$active ? '4px 4px 4px 0px rgba(74, 144, 226, 0.25)' : 'none'};
  background: ${props => props.$active ? 'rgba(255, 255, 255, 0.8)' : 'rgba(255, 255, 255, 0.4)'};

  & img {
    width: 65px;
    height: auto;
    object-fit: contain;
  }
`;

const CustomEmoji = styled.div`
  font-size: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export default function GoalButtons() {
  const [activeGoal, setActiveGoal] = useState('car');

  return (
    <ButtonsGrid>
      <ButtonCard $active={activeGoal === 'car'} onClick={() => setActiveGoal('car')}>
        <img src={ICON_CAR_SRC} alt="Car" />
        Car
      </ButtonCard>
      
      <ButtonCard $active={activeGoal === 'travel'} onClick={() => setActiveGoal('travel')}>
        <img src={ICON_AERO_SRC} alt="Travel" />
        Travel
      </ButtonCard>
      
      <ButtonCard $active={activeGoal === 'home'} onClick={() => setActiveGoal('home')}>
        <img src={ICON_HOUSE_SRC} alt="Home" />
        Home
      </ButtonCard>
      
      <ButtonCard $active={activeGoal === 'custom'} onClick={() => setActiveGoal('custom')}>
        <CustomEmoji>🎯</CustomEmoji>
        Custom
      </ButtonCard>
    </ButtonsGrid>
  );
}
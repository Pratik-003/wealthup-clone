'use client';

import React, { useState } from 'react';
import styled from 'styled-components';


const ICON_CAR_SRC = "/car.png"; 
const FULL_CAR_SRC = "/car.png"; 



const RightContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
`;

// Exact Figma Specs for the Card
const GlassCard = styled.div`
  width: 507px;
  height: 338px;
  background: #F8FAFC33; /* Exact hex with 20% opacity */
  border: 1px solid rgba(74, 144, 226, 0.4); /* Soft blue border */
  border-radius: 40px;
  box-shadow: 0px 4px 24px 10px #4A90E240; /* Exact Figma shadow */
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: 30px 40px;
  display: flex;
  flex-direction: column;
  z-index: 2;
`;

const CardTitle = styled.h3`
  text-align: center;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 18px;
  color: #294F7C;
  margin-bottom: 25px;
`;

const ContentRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 30px;
`;

const SlidersColumn = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
`;

const LabelRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Label = styled.span`
  font-family: 'Urbanist', sans-serif;
  font-size: 13px;
  color: #294F7C;
`;

const Value = styled.span`
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 14px;
  color: #294F7C;
`;

const SliderTrack = styled.input`
  -webkit-appearance: none;
  width: 100%;
  height: 6px;
  border-radius: 5px;
  outline: none;
  
  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #294F7C;
    border: 3px solid #e5f0fa;
    box-shadow: 0 0 0 1px #294F7C;
    cursor: pointer;
  }
`;

const SliderMarkers = styled.div`
  display: flex;
  justify-content: space-between;
  font-family: 'Urbanist', sans-serif;
  font-size: 10px;
  color: #8da4be;
  margin-top: 5px;
`;

const ActionButton = styled.button`
  background: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(41, 79, 124, 0.3);
  border-radius: 50px;
  padding: 10px 20px;
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: #294F7C;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: fit-content;
  cursor: pointer;
  margin-top: 10px;


  & img { 
    height: 44px; 
    width: auto;
    object-fit: contain;
  }
`;

const ResultsColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 180px;
`;

const ResultBox = styled.div`
  background: white;
  border-radius: 16px;
  padding: 15px;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0,0,0,0.02);
  border: 1px solid #eef2f6;
`;

const ResultLabel = styled.div`
  font-family: 'Urbanist', sans-serif;
  font-size: 12px;
  color: #294F7C;
  margin-bottom: 5px;
`;

const ResultAmount = styled.div`
  font-family: 'Inter', sans-serif;
  font-size: 24px;
  font-weight: 700;
  color: #294F7C;
`;

const OrDivider = styled.div`
  text-align: center;
  font-family: 'Urbanist', sans-serif;
  font-size: 11px;
  color: #8da4be;
`;

const CarArea = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  /* Massive negative margin to completely eliminate the gap okk */
  margin-top: -150px; 
  width: 100%;
  /* Ensures the car sits on top if it overlaps the glass card */
  z-index: 3; 
`;

const CarImage = styled.img`
  /* Forcing a large width so it spans nicely across the bottom */
  width: 600px; 
  height: auto; 
  z-index: 2;
  /* Shift slightly to center it visually under the card */
  margin-left: -30px; 
`;

const FloorShadow = styled.div`
  width: 500px; 
  height: 25px; 
  background: rgba(0, 57, 81, 0.6);
  border-radius: 50%; 
  filter: blur(15px); 
  position: absolute;
  bottom: 170px; 
  margin-left: -30px; 
  z-index: 1;
`;



export default function CalculatorSection() {
  const [carPrice, setCarPrice] = useState(20);
  const [years, setYears] = useState(5);

  const getSliderBackground = (value, min, max) => {
    const percentage = ((value - min) / (max - min)) * 100;
    return `linear-gradient(to right, #4A90E2 ${percentage}%, rgba(255,255,255,0.8) ${percentage}%)`;
  };

  return (
    <RightContentWrapper>
      <GlassCard>
        <CardTitle>Buy a car</CardTitle>
        <ContentRow>
          <SlidersColumn>
            <InputGroup>
              <LabelRow>
                <Label>Car price</Label>
                <Value>₹ {carPrice}L</Value>
              </LabelRow>
              <SliderTrack 
                type="range" min="5" max="100" 
                value={carPrice} onChange={(e) => setCarPrice(e.target.value)}
                style={{ background: getSliderBackground(carPrice, 5, 100) }}
              />
              <SliderMarkers>
                <span>₹ 5L</span>
                <span>₹ 1cr</span>
              </SliderMarkers>
            </InputGroup>

            <InputGroup>
              <LabelRow>
                <Label>Time to buy</Label>
                <Value>{years} years</Value>
              </LabelRow>
              <SliderTrack 
                type="range" min="1" max="10" 
                value={years} onChange={(e) => setYears(e.target.value)}
                style={{ background: getSliderBackground(years, 1, 10) }}
              />
            </InputGroup>

            <ActionButton>
              Let's get your car <img src={ICON_CAR_SRC} alt="car" />
            </ActionButton>
          </SlidersColumn>

          <ResultsColumn>
            <ResultBox>
              <ResultLabel>Lump Sum</ResultLabel>
              <ResultAmount>₹ 11.3L</ResultAmount>
            </ResultBox>
            <OrDivider>OR</OrDivider>
            <ResultBox>
              <ResultLabel>Monthly SIP</ResultLabel>
              <ResultAmount>₹ 24k</ResultAmount>
            </ResultBox>
          </ResultsColumn>
        </ContentRow>
      </GlassCard>

      <CarArea>
        <CarImage src={FULL_CAR_SRC} alt="Teal Car" />
        <FloorShadow />
      </CarArea>
    </RightContentWrapper>
  );
}
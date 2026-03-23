'use client';

import React from 'react';
import styled from 'styled-components';



const SectionContainer = styled.div`
  width: 1040px;
  margin: 80px auto; /* Gives nice breathing room from the previous section */
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Title = styled.h2`
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 36px;
  color: #294F7C;
  margin: 0 0 16px 0;
  text-align: center;
  letter-spacing: -0.5px;
`;

const Subtitle = styled.p`
  font-family: 'Urbanist', sans-serif;
  font-weight: 400;
  font-size: 18px;
  color: #516583;
  line-height: 1.5;
  margin: 0 0 50px 0;
  text-align: center;
  max-width: 800px; /* Keeps the text wrapping nicely like the image */
`;

const CardsGrid = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  gap: 30px; /* Perfect spacing between the 3 cards */
`;


const TrayCard = styled.div`
  flex: 1;
  height: 260px; /* Adjust height as needed */
  background: rgba(225, 240, 255, 0.3); /* Very soft glass background */
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.4);
  

  box-shadow: 
    inset 4px 4px 10px rgba(0, 40, 80, 0.08), 
    inset -4px -4px 12px rgba(255, 255, 255, 0.9), 
    0 10px 20px rgba(0, 0, 0, 0.02);
    
  display: flex;
  flex-direction: column;
`;

const TabHeader = styled.div`
  background: #4B6A8E; /* Dark blue tab color */
  border-radius: 18px 18px 12px 12px; /* Slightly less rounded at the bottom */
  margin: 8px 8px 0 8px; /* Sits snugly inside the tray with a small gap */
  padding: 22px 15px;
  
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 16px;
  color: #FFFFFF;
  text-align: center;
  line-height: 1.3;

  box-shadow: 0 6px 15px rgba(0, 40, 80, 0.2);
`;


export default function WhyGrowFaster() {
  return (
    <SectionContainer>
      <Title>Why Your Wealth Grows Faster With WealthUp</Title>
      <Subtitle>
        A smarter investment approach combining expert-curated opportunities, dynamic portfolio<br/>
        adjustments, and tax-efficient strategies.
      </Subtitle>
      
      <CardsGrid>
        
        {/* Card 1 */}
        <TrayCard>
          <TabHeader>Handpicked Investments</TabHeader>
        </TrayCard>

        {/* Card 2 */}
        <TrayCard>
          <TabHeader>Capitalizing on Opportunities</TabHeader>
        </TrayCard>

        {/* Card 3 */}
        <TrayCard>
          <TabHeader>Optimized for Tax Efficiency</TabHeader>
        </TrayCard>

      </CardsGrid>
    </SectionContainer>
  );
}
'use client';

import React, { useState } from 'react';
import styled from 'styled-components';

const SectionContainer = styled.div`
  width: 1040px;
  margin: 60px auto 100px auto; /* Added bottom margin for page padding */
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Title = styled.h2`
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 36px;
  color: #294F7C;
  line-height: 100%;
  margin: 0 0 16px 0;
  text-align: center;
`;

const Subtitle = styled.p`
  font-family: 'Urbanist', sans-serif;
  font-weight: 400;
  font-size: 20px;
  color: #516583;
  line-height: 100%;
  margin: 0 0 90px 0; 
  text-align: center;
`;

const CardsWrapper = styled.div`
  width: 835px; 
  height: 172px; 
  display: flex;
  justify-content: center;
  gap: 70px; 
  align-items: center;
  position: relative;
`;

const IsoCard = styled.div`
  width: 210px; 
  height: 100px;
  border-radius: 16px;
  transform: rotate(-30.96deg) skewX(20deg) scaleY(0.9);
  
  background: ${props => props.$active ? '#426081' : '#F2F7FD'};
  border: ${props => props.$active ? '1px solid #426081' : '1px solid #AEC7E6'};
  
  box-shadow: ${props => props.$active 
    ? '-1px 2px 0 #283e58, -2px 4px 0 #283e58, -3px 6px 0 #283e58, -4px 8px 0 #283e58, -5px 10px 0 #283e58, -10px 20px 20px rgba(0,0,0,0.2)' 
    : '-1px 2px 0 #D1E1F4, -2px 4px 0 #D1E1F4, -3px 6px 0 #D1E1F4, -4px 8px 0 #D1E1F4, -5px 10px 0 #D1E1F4, -10px 20px 20px rgba(41,79,124,0.1)'};
  
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 10px;
  
  position: relative;
  z-index: 2;
  
  margin-top: ${props => props.$active ? '-45px' : '0'};
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
     margin-top: -50px;
  }
`;

const ContentWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 100%;
`;

const IconCircle = styled.div`
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${props => props.$active ? '#FFFFFF' : '#e5f0fa'};
  color: ${props => props.$active ? '#426081' : '#294F7C'};
  border: ${props => props.$active ? 'none' : '1px solid #AEC7E6'};
  flex-shrink: 0;
`;

const CardLabel = styled.span`
  font-family: 'Urbanist', sans-serif;
  font-weight: 600;
  font-size: 20px;
  line-height: 100%;
  text-align: center;
  color: ${props => props.$active ? '#FFFFFF' : '#294F7C'};
  white-space: pre-line; 
`;


const InfoPanelContainer = styled.div`
  width: 1040px;
  margin-top: 60px; /* Space between cards and panel */
  display: flex;
  border-radius: 16px;
  border: 1px solid #AEC7E6;
  background: rgba(220, 236, 251, 0.4); /* Very light blue transparent */
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 20px rgba(41, 79, 124, 0.05);
  overflow: hidden; /* Keeps the active background contained */
`;

const InfoColumn = styled.div`
  flex: 1;
  padding: 40px 30px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  position: relative;
  background: ${props => props.$active ? '#426081' : 'transparent'};
  z-index: ${props => props.$active ? 2 : 1};
  box-shadow: ${props => props.$active ? '15px 0 25px -10px rgba(0, 0, 0, 0.2)' : 'none'};
  transition: all 0.3s ease;
`;

const InfoHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
`;

const InfoTitle = styled.h4`
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 20px;
  color: ${props => props.$active ? '#FFFFFF' : '#294F7C'};
  margin: 0;
`;

const InfoText = styled.p`
  font-family: 'Urbanist', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: ${props => props.$active ? '#FFFFFF' : '#516583'};
  opacity: ${props => props.$active ? 0.9 : 1};
  margin: 0;
`;

// --- SVG ICONS ---
const ChartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
    <polyline points="16 7 22 7 22 13"></polyline>
  </svg>
);

const TagIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"></path>
  </svg>
);

const BriefcaseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
  </svg>
);

export default function GrowWealth() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <SectionContainer>
      <Title>Multiple ways to grow your wealth</Title>
      <Subtitle>Diversified investment options selected and optimized by WealthUp.</Subtitle>
      
      <CardsWrapper>
        <IsoCard $active={activeTab === 0} onClick={() => setActiveTab(0)}>
          <ContentWrapper>
            <IconCircle $active={activeTab === 0}><ChartIcon /></IconCircle>
            <CardLabel $active={activeTab === 0}>Mutual{"\n"}Funds</CardLabel>
          </ContentWrapper>
        </IsoCard>

        <IsoCard $active={activeTab === 1} onClick={() => setActiveTab(1)}>
          <ContentWrapper>
            <IconCircle $active={activeTab === 1}><TagIcon /></IconCircle>
            <CardLabel $active={activeTab === 1}>Bonds</CardLabel>
          </ContentWrapper>
        </IsoCard>

        <IsoCard $active={activeTab === 2} onClick={() => setActiveTab(2)}>
          <ContentWrapper>
            <IconCircle $active={activeTab === 2}><BriefcaseIcon /></IconCircle>
            <CardLabel $active={activeTab === 2}>Invoice{"\n"}Discounting</CardLabel>
          </ContentWrapper>
        </IsoCard>
      </CardsWrapper>

      <InfoPanelContainer>

        <InfoColumn $active={activeTab === 0}>
          <InfoHeader>
            <IconCircle $active={activeTab === 0}><ChartIcon /></IconCircle>
            <InfoTitle $active={activeTab === 0}>Mutual Funds</InfoTitle>
          </InfoHeader>
          <InfoText $active={activeTab === 0}>
            Professionally managed portfolios designed to grow your wealth over the long term. Diversified across sectors and asset classes to balance risk and returns.
          </InfoText>
        </InfoColumn>


        <InfoColumn $active={activeTab === 1}>
          <InfoHeader>
            <IconCircle $active={activeTab === 1}><TagIcon /></IconCircle>
            <InfoTitle $active={activeTab === 1}>Bonds</InfoTitle>
          </InfoHeader>
          <InfoText $active={activeTab === 1}>
            Stable income-generating investments for predictable and steady returns. Ideal for investors seeking lower volatility and consistent cash flow.
          </InfoText>
        </InfoColumn>


        <InfoColumn $active={activeTab === 2}>
          <InfoHeader>
            <IconCircle $active={activeTab === 2}><BriefcaseIcon /></IconCircle>
            <InfoTitle $active={activeTab === 2}>Invoice Discounting</InfoTitle>
          </InfoHeader>
          <InfoText $active={activeTab === 2}>
            Access short-term investment opportunities backed by verified business invoices. Earn attractive returns while supporting real business transactions.
          </InfoText>
        </InfoColumn>
      </InfoPanelContainer>

    </SectionContainer>
  );
}
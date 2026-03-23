'use client';

import React from 'react';
import styled from 'styled-components';


const AVATAR_1 = "https://i.pravatar.cc/100?img=1";
const AVATAR_2 = "https://i.pravatar.cc/100?img=2";
const AVATAR_3 = "https://i.pravatar.cc/100?img=3";

const LeftContentContainer = styled.div`
  /* The overarching container for the left side text */
  display: flex;
  flex-direction: column;
  max-width: 494px; /* From your Figma specs */
  margin-top: 0px; 
`;

const TrustedBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(255, 255, 255, 0.4); 
  padding: 6px 20px 6px 6px;
  border-radius: 50px;
  font-family: 'Urbanist', sans-serif; 
  font-size: 13px;
  color: #64748b;
  margin-bottom: 35px;
  width: fit-content;
  border: 1px solid rgba(255, 255, 255, 0.6);
`;

const AvatarStack = styled.div`
  display: flex;
  & img {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    border: 2px solid #e5f0fa;
    margin-right: -10px;
  }
`;

const MainHeading = styled.h1`
  /* Exact Figma Specs */
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  font-size: 56px;
  line-height: 100%; /* or 1em */
  letter-spacing: 0%;
  

  color: #294F7C; 
  margin-bottom: 24px;
  
  & span {

    color: #4c87fb; 
  }
`;

const SubText = styled.p`
  /* Exact Figma Specs */
  font-family: 'Urbanist', sans-serif;
  font-weight: 400;
  font-size: 20px;
  line-height: 1.2; 
  letter-spacing: 0%;
  
  color: #294F7C;
  opacity: 0.8; 
  max-width: 464px;
`;

export default function HeroText() {
  return (
    <LeftContentContainer>
      <TrustedBadge>
        <AvatarStack>
          <img src={AVATAR_1} alt="user 1" />
          <img src={AVATAR_2} alt="user 2" />
          <img src={AVATAR_3} alt="user 3" />
        </AvatarStack>
        Trusted by over 2,000 users
      </TrustedBadge>

      <MainHeading>
        Plan your life<br />
        goals. <span>We’ll plan<br />
        the investments.</span>
      </MainHeading>

      <SubText>
        WealthUp helps you achieve goals through personalised goal based investing.
      </SubText>
    </LeftContentContainer>
  );
}
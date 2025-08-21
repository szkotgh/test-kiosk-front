import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { languages } from '../data/languages';
import { WelcomeScreenProps } from '../types';

const WelcomeContainer = styled.div`
  width: 100vw;
  height: 100vh;
  background: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)),
              url('https://placehold.co/1080x1920/2C3E50/FFFFFF?text=Welcome+to+Our+Restaurant') center/cover;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
  position: relative;
  max-width: 1080px;
  max-height: 1920px;
  margin: 0 auto;
`;

const WelcomeTitle = styled.h1`
  font-size: 3.5rem;
  margin-bottom: 4rem;
  text-align: center;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
  line-height: 1.2;
  
  @media (max-width: 1080px) {
    font-size: 3rem;
    margin-bottom: 3rem;
  }
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
    margin-bottom: 2.5rem;
  }
`;

const OrderTypeContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-bottom: 4rem;
  width: 80%;
  max-width: 600px;
  
  @media (max-width: 768px) {
    gap: 1.5rem;
    margin-bottom: 3rem;
  }
`;

const OrderButton = styled.button<{ variant: 'primary' | 'secondary' }>`
  padding: 2rem 3rem;
  font-size: 1.8rem;
  border: none;
  border-radius: 16px;
  background: ${props => props.variant === 'primary' ? '#ffd700' : '#ffed4e'};
  color: #333;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 6px 20px rgba(255, 215, 0, 0.4);
  min-height: 80px;
  font-weight: 600;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(255, 215, 0, 0.5);
    background: ${props => props.variant === 'primary' ? '#ffed4e' : '#fff9c4'};
  }
  
  &:active {
    transform: translateY(0);
  }
  
  @media (max-width: 1080px) {
    padding: 1.8rem 2.5rem;
    font-size: 1.6rem;
    min-height: 70px;
  }
  
  @media (max-width: 768px) {
    padding: 1.5rem 2rem;
    font-size: 1.4rem;
    min-height: 60px;
  }
`;

const LanguageContainer = styled.div`
  position: absolute;
  top: 3rem;
  right: 3rem;
  display: flex;
  gap: 1.5rem;
  
  @media (max-width: 1080px) {
    top: 2rem;
    right: 2rem;
  }
  
  @media (max-width: 768px) {
    top: 1.5rem;
    right: 1.5rem;
    gap: 1rem;
  }
`;

const LanguageButton = styled.button`
  padding: 1rem 1.5rem;
  border: 3px solid white;
  border-radius: 12px;
  background: transparent;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1.2rem;
  font-weight: 600;
  min-height: 50px;
  min-width: 80px;
  
  &:hover {
    background: white;
    color: #2c3e50;
    transform: scale(1.05);
  }
  
  &.active {
    background: white;
    color: #2c3e50;
    box-shadow: 0 4px 15px rgba(255, 255, 255, 0.3);
  }
  
  @media (max-width: 1080px) {
    padding: 0.8rem 1.2rem;
    font-size: 1.1rem;
    min-height: 45px;
    min-width: 70px;
  }
  
  @media (max-width: 768px) {
    padding: 0.7rem 1rem;
    font-size: 1rem;
    min-height: 40px;
    min-width: 60px;
  }
`;

const WelcomeScreen: React.FC<WelcomeScreenProps> = () => {
  const navigate = useNavigate();
  const { state, actions } = useApp();
  const t = languages[state.language];

  const handleOrderTypeSelect = (orderType: 'takeout' | 'dineIn') => {
    actions.setOrderType(orderType);
    navigate('/menu');
  };

  const handleLanguageChange = (language: 'ko' | 'en') => {
    actions.setLanguage(language);
  };

  return (
    <WelcomeContainer>
      <LanguageContainer>
        <LanguageButton
          className={state.language === 'ko' ? 'active' : ''}
          onClick={() => handleLanguageChange('ko')}
        >
          {t.korean}
        </LanguageButton>
        <LanguageButton
          className={state.language === 'en' ? 'active' : ''}
          onClick={() => handleLanguageChange('en')}
        >
          {t.english}
        </LanguageButton>
      </LanguageContainer>

      <WelcomeTitle>{t.welcome}</WelcomeTitle>
      
      <OrderTypeContainer>
        <OrderButton
          variant="primary"
          onClick={() => handleOrderTypeSelect('takeout')}
        >
          {t.takeout}
        </OrderButton>
        <OrderButton
          variant="secondary"
          onClick={() => handleOrderTypeSelect('dineIn')}
        >
          {t.dineIn}
        </OrderButton>
      </OrderTypeContainer>
    </WelcomeContainer>
  );
};

export default WelcomeScreen;

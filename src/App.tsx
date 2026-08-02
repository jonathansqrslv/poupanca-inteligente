import React, { useState } from 'react';
import styled from 'styled-components';
import { Eye, EyeOff } from 'lucide-react';
import TopHeader from './components/TopHeader';
import QuickActions from './components/QuickActions';
import AccountCard from './components/AccountCard';
import CreditCardCard from './components/CreditCardCard';
import InvestmentCard from './components/InvestmentCard';
import SmartPiggyBankFeature from './components/SmartPiggyBankFeature';
import BottomNavigation from './components/BottomNavigation';

const AppContainer = styled.div`
  max-width: 430px;
  min-width: 360px;
  width: 100%;
  margin: 0 auto;
  min-height: 100vh;
  background-color: #003BFF;
  position: relative;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
`;

const ContentArea = styled.div`
  background-color: #F1F2F4;
  border-radius: 20px 20px 0 0;
  margin-top: 0;
  padding: 32px 24px 160px 24px;
  flex: 1;
  position: relative;
  z-index: 1;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding: 0 4px;
`;

const SectionTitle = styled.h1`
  font-size: 22px;
  font-weight: 600;
  color: #1F1F24;
`;

const EyeButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #4A4D57;
  
  &:hover {
    opacity: 0.7;
  }
  
  svg {
    width: 24px;
    height: 24px;
  }
`;

const CardsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 32px;
`;

const MobileBankApp: React.FC = () => {
  const [showValues, setShowValues] = useState(true);
  const [rawBalance, setRawBalance] = useState(120);

  const getDisplayBalance = () => {
    if (!showValues) return 'R$ ••••••';
    return `R$ ${rawBalance.toFixed(2).replace('.', ',')}`;
  };

  const toggleValues = () => {
    setShowValues(!showValues);
  };

  const handleSave = (amount: number) => {
    setRawBalance(prev => Math.max(0, prev - amount));
  };

  return (
    <AppContainer>
      <TopHeader userInitials="JS" userLevel="Nível 4">
        <SmartPiggyBankFeature onSave={handleSave} />
      </TopHeader>

      <ContentArea>
        <SectionHeader>
          <SectionTitle>Meu banco</SectionTitle>
          <EyeButton onClick={toggleValues} aria-label={showValues ? 'Ocultar valores' : 'Mostrar valores'}>
            {showValues ? <Eye /> : <EyeOff />}
          </EyeButton>
        </SectionHeader>

        <QuickActions />

        <CardsContainer>
          <AccountCard balance={getDisplayBalance()} />
          <CreditCardCard description="Cartões com os benefícios de ser..." />
          <InvestmentCard />
        </CardsContainer>
      </ContentArea>

      <BottomNavigation />
    </AppContainer>
  );
};

export default MobileBankApp;

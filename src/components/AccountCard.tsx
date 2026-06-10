import React from 'react';
import styled from 'styled-components';
import { ChevronRight, Landmark } from 'lucide-react';

const Card = styled.div`
  background-color: #FFFFFF;
  border-radius: 28px;
  padding: 28px;
  width: 100%;
  height: 220px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  cursor: pointer;
  transition: transform 0.2s ease;
  
  &:active {
    transform: scale(0.98);
  }
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const IconWrapper = styled.div`
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #4A4D57;
  
  svg {
    width: 24px;
    height: 24px;
  }
`;

const CardTitle = styled.span`
  font-size: 16px;
  font-weight: 600;
  color: #1F1F24;
`;

const ChevronIcon = styled.div`
  color: #4F4F5A;
  display: flex;
  align-items: center;
  
  svg {
    width: 20px;
    height: 20px;
  }
`;

const BalanceSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const BalanceLabel = styled.span`
  font-size: 14px;
  color: #4F4F5A;
  font-weight: 500;
`;

const BalanceValue = styled.span`
  font-size: 28px;
  font-weight: 600;
  color: #1F1F24;
  letter-spacing: -0.5px;
`;

interface AccountCardProps {
  balance?: string;
  onClick?: () => void;
}

const AccountCard: React.FC<AccountCardProps> = ({ 
  balance = 'R$ 0,00',
  onClick 
}) => {
  return (
    <Card onClick={onClick}>
      <CardHeader>
        <HeaderLeft>
          <IconWrapper>
            <Landmark />
          </IconWrapper>
          <CardTitle>Conta corrente</CardTitle>
        </HeaderLeft>
        <ChevronIcon>
          <ChevronRight />
        </ChevronIcon>
      </CardHeader>
      <BalanceSection>
        <BalanceLabel>Saldo</BalanceLabel>
        <BalanceValue>{balance}</BalanceValue>
      </BalanceSection>
    </Card>
  );
};

export default AccountCard;

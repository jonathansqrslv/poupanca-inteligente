import React from 'react';
import styled from 'styled-components';
import { ChevronRight, TrendingUp } from 'lucide-react';

const Card = styled.div`
  background-color: #FFFFFF;
  border-radius: 24px;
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

const ContentSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const BalanceLabel = styled.span`
  font-size: 14px;
  color: #4F4F5A;
  font-weight: 600;
`;

const BalanceValue = styled.span`
  font-size: 28px;
  font-weight: 600;
  color: #1F1F24;
  letter-spacing: -0.5px;
`;

const CardDescription = styled.p`
  font-size: 14px;
  color: #4F4F5A;
  line-height: 1.5;
  font-weight: 600;
`;

interface InvestmentCardProps {
  onClick?: () => void;
}

const InvestmentCard: React.FC<InvestmentCardProps> = ({ onClick }) => {
  return (
    <Card onClick={onClick}>
      <CardHeader>
        <HeaderLeft>
          <IconWrapper>
            <TrendingUp />
          </IconWrapper>
          <CardTitle>Investimentos</CardTitle>
        </HeaderLeft>
        <ChevronIcon>
          <ChevronRight />
        </ChevronIcon>
      </CardHeader>
      <ContentSection>
        <BalanceLabel>Saldo total</BalanceLabel>
        <BalanceValue>R$ 52.300,00</BalanceValue>
        <CardDescription>Seu portfolio diversificado</CardDescription>
      </ContentSection>
    </Card>
  );
};

export default InvestmentCard;

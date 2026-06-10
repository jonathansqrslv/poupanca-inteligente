import React from 'react';
import styled from 'styled-components';
import { Sparkles } from 'lucide-react';

const Card = styled.div`
  background-color: #FFFFFF;
  border-radius: 28px;
  padding: 24px;
  width: 100%;
  height: 220px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  cursor: pointer;
  transition: transform 0.2s ease;

  &:active {
    transform: scale(0.98);
  }
`;

const AIIcon = styled.div`
  position: absolute;
  top: 24px;
  right: 24px;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 22px;
    height: 22px;
    color: #FF6200;
  }
`;

const CardTitle = styled.h2`
  font-size: 18px;
  font-weight: 600;
  color: #1F1F24;
  margin-bottom: 8px;
  padding-right: 40px;
`;

const SuggestionText = styled.p`
  font-size: 12px;
  color: #4F4F5A;
  line-height: 1.3;
  margin-bottom: 8px;
  padding-right: 40px;
`;

const ProgressTrack = styled.div`
  width: 100%;
  height: 8px;
  background-color: #E5E7EB;
  border-radius: 4px;
  margin-bottom: 8px;
  overflow: hidden;
`;

const ProgressFill = styled.div<{ percentage: number }>`
  height: 100%;
  width: ${props => props.percentage}%;
  background-color: #003BFF;
  border-radius: 4px;
  transition: width 0.3s ease;
`;

const ValuesRow = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #1F1F24;
  margin-bottom: 8px;
`;

const ButtonsRow = styled.div`
  display: flex;
  gap: 8px;
  width: 100%;
`;

const PrimaryButton = styled.button`
  flex: 1;
  height: 36px;
  border-radius: 12px;
  background-color: #003BFF;
  color: #FFFFFF;
  font-size: 14px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.2s ease;

  &:active {
    opacity: 0.9;
    transform: scale(0.98);
  }
`;

const SecondaryButton = styled.button`
  flex: 1;
  height: 36px;
  border-radius: 12px;
  background-color: transparent;
  color: #4A4D57;
  font-size: 14px;
  font-weight: 600;
  border: 1.5px solid #E5E7EB;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease;

  &:active {
    background-color: #F1F2F4;
    transform: scale(0.98);
  }
`;

const SmartPiggyBankCard: React.FC = () => {
  return (
    <Card>
      <AIIcon>
        <Sparkles />
      </AIIcon>
      <div>
        <CardTitle>Guardar dinheiro hoje</CardTitle>
        <SuggestionText>
          Você pode guardar R$ 50 hoje sem comprometer sua semana
        </SuggestionText>
      </div>
      <div>
        <ProgressTrack>
          <ProgressFill percentage={60} />
        </ProgressTrack>
        <ValuesRow>R$ 300 de R$ 500</ValuesRow>
        <ButtonsRow>
          <PrimaryButton>Guardar R$ 50</PrimaryButton>
          <SecondaryButton>Ajustar</SecondaryButton>
        </ButtonsRow>
      </div>
    </Card>
  );
};

export default SmartPiggyBankCard;

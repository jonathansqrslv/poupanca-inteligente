import React, { useState } from 'react';
import styled from 'styled-components';
import { Sparkles } from 'lucide-react';
import SaveMoneyModal from './SaveMoneyModal';

const Content = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin-top: 16px;
  margin-bottom: 0;
  gap: 16px;
`;

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`;

const TitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const AIIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 8px;

  svg {
    width: 24px;
    height: 24px;
    color: #FFFFFF;
  }
`;

const CardTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #FFFFFF;
  margin: 0;
  line-height: 1.2;
`;

const SuggestionText = styled.p`
  font-size: 14px;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.4;
  margin: 0;
  max-width: 260px;
`;

const ProgressTrack = styled.div`
  width: 100%;
  height: 8px;
  background-color: rgba(255, 255, 255, 0.25);
  border-radius: 4px;
  overflow: hidden;
`;

const ProgressFill = styled.div<{ percentage: number }>`
  height: 100%;
  width: ${props => props.percentage}%;
  background-color: #FFFFFF;
  border-radius: 4px;
  transition: width 0.3s ease;
`;

const ValuesRow = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #FFFFFF;
  margin-top: 8px;
`;

const ButtonsRow = styled.div`
  display: flex;
  gap: 16px;
  width: 100%;
`;

const PrimaryButton = styled.button`
  flex: 1;
  height: 48px;
  border-radius: 12px;
  background-color: #FFFFFF;
  color: #003BFF;
  font-size: 16px;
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
  height: 48px;
  border-radius: 12px;
  background-color: transparent;
  color: #FFFFFF;
  font-size: 16px;
  font-weight: 600;
  border: 1px solid rgba(255, 255, 255, 0.4);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease;

  &:active {
    background-color: rgba(255, 255, 255, 0.1);
    transform: scale(0.98);
  }
`;

const SmartPiggyBankFeature: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [progress, setProgress] = useState(60);
  const [accumulated, setAccumulated] = useState(300);
  const [suggestionText, setSuggestionText] = useState(
    'Você pode guardar R$ 50 hoje<br />sem comprometer sua semana'
  );

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleConfirm = () => {
    setIsModalOpen(false);
    setProgress(70);
    setAccumulated(350);
    setSuggestionText('Você está mais perto da sua meta');
  };

  return (
    <>
      <Content>
        <HeaderRow>
          <TitleGroup>
            <CardTitle>Guardar dinheiro hoje</CardTitle>
            <SuggestionText dangerouslySetInnerHTML={{ __html: suggestionText }} />
          </TitleGroup>
          <AIIcon>
            <Sparkles />
          </AIIcon>
        </HeaderRow>
        <div>
          <ProgressTrack>
            <ProgressFill percentage={progress} />
          </ProgressTrack>
          <ValuesRow>R$ {accumulated} de R$ 500</ValuesRow>
        </div>
        <ButtonsRow>
          <PrimaryButton onClick={handleOpenModal}>Guardar R$ 50</PrimaryButton>
          <SecondaryButton>Ajustar</SecondaryButton>
        </ButtonsRow>
      </Content>
      <SaveMoneyModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onConfirm={handleConfirm}
      />
    </>
  );
};

export default SmartPiggyBankFeature;

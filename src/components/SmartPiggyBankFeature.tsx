import React, { useState } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { Sparkles } from 'lucide-react';
import SaveMoneyModal from './SaveMoneyModal';

const progressPulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.4); }
  50% { box-shadow: 0 0 8px 2px rgba(255, 255, 255, 0.3); }
  100% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0); }
`;

const successFlash = keyframes`
  0% { background-color: #34C759; box-shadow: 0 0 12px 2px rgba(52, 199, 89, 0.5); }
  100% { background-color: #FFFFFF; box-shadow: 0 0 0 0 rgba(52, 199, 89, 0); }
`;

const activePulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(52, 199, 89, 0.6); }
  50% { box-shadow: 0 0 6px 2px rgba(52, 199, 89, 0.4); }
`;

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

const ActiveStatus = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
`;

const ActiveDot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #34C759;
  flex-shrink: 0;
  animation: ${activePulse} 2s ease-in-out infinite;
`;

const ActiveText = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
`;

const ProgressTrack = styled.div`
  width: 100%;
  height: 8px;
  background-color: rgba(255, 255, 255, 0.25);
  border-radius: 4px;
  overflow: hidden;
`;

const ProgressFill = styled.div<{ percentage: number; success?: boolean }>`
  height: 100%;
  width: ${props => props.percentage}%;
  background-color: #FFFFFF;
  border-radius: 4px;
  animation: ${props => props.success
    ? css`${successFlash} 0.6s ease-out, ${progressPulse} 0.6s ease-out`
    : css`${progressPulse} 0.6s ease-out`
  };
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
  transition: all 0.15s ease;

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
  transition: all 0.15s ease;

  &:active {
    background-color: rgba(255, 255, 255, 0.1);
    transform: scale(0.98);
  }
`;

type ViewMode = 'suggestion' | 'automated' | 'neutral';

interface SmartPiggyBankFeatureProps {
  onSave?: (amount: number) => void;
}

const SmartPiggyBankFeature: React.FC<SmartPiggyBankFeatureProps> = ({ onSave }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('suggestion');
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

  const handleConfirm = (amount: number) => {
    if (onSave) onSave(amount);
    setProgress(70);
    setAccumulated(350);
    setSuggestionText('Você está mais perto da sua meta');
  };

  const handleAutomate = () => {
    setIsModalOpen(false);
    setViewMode('automated');
    setSuggestionText('Automatizado! Sua economia está programada');
  };

  return (
    <>
      <Content>
        <HeaderRow>
          <TitleGroup>
            {viewMode !== 'neutral' && (
              <CardTitle>
                {viewMode === 'automated' ? 'Cofrinho Inteligente' : 'Guardar dinheiro hoje'}
              </CardTitle>
            )}
            {viewMode === 'automated' && (
              <ActiveStatus>
                <ActiveDot />
                <ActiveText>Guardando R$ 50 toda semana</ActiveText>
              </ActiveStatus>
            )}
            {viewMode === 'suggestion' && (
              <SuggestionText dangerouslySetInnerHTML={{ __html: suggestionText }} />
            )}
            {viewMode === 'neutral' && (
              <SuggestionText>Continue acompanhando seu progresso</SuggestionText>
            )}
          </TitleGroup>
          {viewMode !== 'neutral' && (
            <AIIcon>
              <Sparkles />
            </AIIcon>
          )}
        </HeaderRow>
        <div>
          <ProgressTrack>
            <ProgressFill key={progress} percentage={progress} success={viewMode === 'automated'} />
          </ProgressTrack>
          <ValuesRow>R$ {accumulated} de R$ 500</ValuesRow>
        </div>
        {viewMode === 'suggestion' && (
          <ButtonsRow>
            <PrimaryButton onClick={handleOpenModal}>Guardar R$ 50</PrimaryButton>
            <SecondaryButton>Ajustar</SecondaryButton>
          </ButtonsRow>
        )}
        {viewMode === 'neutral' && (
          <ButtonsRow>
            <SecondaryButton>Ver detalhes</SecondaryButton>
          </ButtonsRow>
        )}
      </Content>
      <SaveMoneyModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onConfirm={handleConfirm}
        onAutomate={handleAutomate}
        onDecline={() => setViewMode('neutral')}
      />
    </>
  );
};

export default SmartPiggyBankFeature;

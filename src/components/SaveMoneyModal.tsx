import React, { useState } from 'react';
import styled from 'styled-components';

const Overlay = styled.div<{ isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  opacity: ${props => props.isOpen ? 1 : 0};
  visibility: ${props => props.isOpen ? 'visible' : 'hidden'};
  transition: opacity 0.3s ease, visibility 0.3s ease;
`;

const Sheet = styled.div<{ isOpen: boolean }>`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: #FFFFFF;
  border-radius: 28px 28px 0 0;
  padding: 24px;
  z-index: 1001;
  transform: translateY(${props => props.isOpen ? '0' : '100%'});
  transition: transform 0.3s ease;
  max-width: 430px;
  margin: 0 auto;
`;

const SheetHeader = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 24px;
`;

const DragHandle = styled.div`
  width: 32px;
  height: 8px;
  background-color: #E5E7EB;
  border-radius: 4px;
`;

const SheetTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #1F1F24;
  margin: 0 0 24px 0;
  text-align: center;
`;

const InputGroup = styled.div`
  margin-bottom: 16px;
`;

const Label = styled.label`
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #4A4D57;
  margin-bottom: 8px;
`;

const Input = styled.input`
  width: 100%;
  height: 48px;
  border-radius: 12px;
  border: 1.5px solid #E5E7EB;
  padding: 0 16px;
  font-size: 16px;
  font-weight: 600;
  color: #1F1F24;
  outline: none;
  box-sizing: border-box;

  &:focus {
    border-color: #003BFF;
  }
`;

const PiggyName = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #1F1F24;
  margin-bottom: 16px;
  padding: 16px 16px;
  background-color: #F1F2F4;
  border-radius: 12px;
`;

const ImpactInfo = styled.div`
  font-size: 14px;
  color: #4A4D57;
  line-height: 1.4;
  margin-bottom: 24px;
  padding: 16px 16px;
  background-color: #F1F2F4;
  border-radius: 12px;
`;

const ButtonsRow = styled.div`
  display: flex;
  gap: 8px;
  width: 100%;
`;

const PrimaryButton = styled.button`
  flex: 1;
  height: 48px;
  border-radius: 12px;
  background-color: #003BFF;
  color: #FFFFFF;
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
  color: #4A4D57;
  font-size: 16px;
  font-weight: 600;
  border: 1px solid #E5E7EB;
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

interface SaveMoneyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const SaveMoneyModal: React.FC<SaveMoneyModalProps> = ({ isOpen, onClose, onConfirm }) => {
  const [value, setValue] = useState('R$ 50,00');

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <>
      <Overlay isOpen={isOpen} onClick={handleOverlayClick} />
      <Sheet isOpen={isOpen}>
        <SheetHeader>
          <DragHandle />
        </SheetHeader>
        <SheetTitle>Confirmar valor</SheetTitle>
        <InputGroup>
          <Label>Valor a guardar</Label>
          <Input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </InputGroup>
        <PiggyName>Viagem</PiggyName>
        <ImpactInfo>
          Você ainda terá R$ 70 disponíveis esta semana
        </ImpactInfo>
        <ButtonsRow>
          <PrimaryButton onClick={onConfirm}>Confirmar</PrimaryButton>
          <SecondaryButton onClick={onClose}>Cancelar</SecondaryButton>
        </ButtonsRow>
      </Sheet>
    </>
  );
};

export default SaveMoneyModal;

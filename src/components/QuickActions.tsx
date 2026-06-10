import React from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPix } from '@fortawesome/free-brands-svg-icons';
import { DollarSign, Shield, ShoppingBag, PiggyBank } from 'lucide-react';

const ScrollContainer = styled.div`
  display: flex;
  gap: 16px;
  overflow-x: auto;
  padding: 8px 0 16px 24px;
  margin-left: -24px;
  margin-right: -24px;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  
  &::-webkit-scrollbar {
    display: none;
  }
  
  &::after {
    content: '';
    flex-shrink: 0;
    width: 24px;
  }
`;

const ActionItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  min-width: 80px;
`;

const ActionCard = styled.button`
  width: 80px;
  height: 80px;
  border-radius: 20px;
  background-color: #FFFFFF;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  
  &:active {
    transform: scale(0.95);
  }
  
  svg {
    width: 28px;
    height: 28px;
    color: #4A4D57;
  }
`;

const ActionLabel = styled.span`
  font-size: 12px;
  color: #1F1F24;
  text-align: center;
  line-height: 1.3;
  font-weight: 500;
  max-width: 80px;
`;

interface QuickActionItemProps {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}

export const QuickActionItem: React.FC<QuickActionItemProps> = ({ icon, label, onClick }) => {
  return (
    <ActionItem>
      <ActionCard onClick={onClick}>
        {icon}
      </ActionCard>
      <ActionLabel>{label}</ActionLabel>
    </ActionItem>
  );
};

const QuickActions: React.FC = () => {
  const actions = [
    { icon: <FontAwesomeIcon icon={faPix} size="lg" />, label: 'Pix e transferir' },
    { icon: <DollarSign />, label: 'Pagar' },
    { icon: <PiggyBank />, label: 'Cofrinhos' },
    { icon: <ShoppingBag />, label: 'Loja' },
    { icon: <Shield />, label: 'Seguros' },
  ];

  return (
    <ScrollContainer>
      {actions.map((action, index) => (
        <QuickActionItem 
          key={index} 
          icon={action.icon} 
          label={action.label} 
        />
      ))}
    </ScrollContainer>
  );
};

export default QuickActions;

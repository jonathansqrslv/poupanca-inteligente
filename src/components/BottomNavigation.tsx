import React, { useState } from 'react';
import styled from 'styled-components';
import { Home, FileText, DollarSign, Heart, Menu } from 'lucide-react';

const NavContainer = styled.nav`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: #FFFFFF;
  height: 90px;
  display: flex;
  justify-content: space-around;
  align-items: flex-start;
  padding-top: 12px;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
  z-index: 100;
  border-radius: 0 0 0 0;
`;

const NavItem = styled.button<{ isActive?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px 12px;
  position: relative;
  
  &:active {
    opacity: 0.8;
  }
`;

const IconContainer = styled.div<{ isActive?: boolean }>`
  width: 48px;
  height: 48px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${props => props.isActive ? '#FF6200' : 'transparent'};
  transition: background-color 0.2s ease;
  
  svg {
    width: 22px;
    height: 22px;
    color: ${props => props.isActive ? '#FFFFFF' : '#4A4D57'};
    transition: color 0.2s ease;
  }
`;

const NavLabel = styled.span<{ isActive?: boolean }>`
  font-size: 12px;
  font-weight: 500;
  color: ${props => props.isActive ? '#FF6200' : '#4A4D57'};
  transition: color 0.2s ease;
`;

interface NavItemData {
  icon: React.ReactNode;
  label: string;
}

const navItems: NavItemData[] = [
  { icon: <Home />, label: 'Home' },
  { icon: <FileText />, label: 'Extrato' },
  { icon: <DollarSign />, label: 'Pagamento' },
  { icon: <Heart />, label: 'Pra você' },
  { icon: <Menu />, label: 'Menu' },
];

const BottomNavigation: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <NavContainer>
      {navItems.map((item, index) => (
        <NavItem 
          key={index} 
          onClick={() => setActiveIndex(index)}
          isActive={index === activeIndex}
        >
          <IconContainer isActive={index === activeIndex}>
            {item.icon}
          </IconContainer>
          <NavLabel isActive={index === activeIndex}>
            {item.label}
          </NavLabel>
        </NavItem>
      ))}
    </NavContainer>
  );
};

export default BottomNavigation;

import React from 'react';
import styled from 'styled-components';
import { Search, Bell, MessageCircle } from 'lucide-react';

const HeaderContainer = styled.div`
  background-color: #003BFF;
  height: auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  position: relative;
`;

const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Avatar = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background-color: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #003BFF;
  font-weight: 700;
  font-size: 18px;
`;

const Badge = styled.div`
  background-color: rgba(255, 255, 255, 0.2);
  color: #FFFFFF;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
`;

const IconsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const IconButton = styled.button`
  background: none;
  border: none;
  color: #FFFFFF;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  
  &:hover {
    opacity: 0.8;
  }
  
  svg {
    width: 24px;
    height: 24px;
  }
`;

interface TopHeaderProps {
  userInitials?: string;
  userLevel?: string;
  children?: React.ReactNode;
}

const TopHeader: React.FC<TopHeaderProps> = ({ 
  userInitials = 'JS', 
  userLevel = 'Nível 4',
  children
}) => {
  return (
    <HeaderContainer>
      <TopRow>
        <UserInfo>
          <Avatar>{userInitials}</Avatar>
          <Badge>{userLevel}</Badge>
        </UserInfo>
        <IconsRow>
          <IconButton aria-label="Buscar">
            <Search />
          </IconButton>
          <IconButton aria-label="Notificações">
            <Bell />
          </IconButton>
          <IconButton aria-label="Mensagens">
            <MessageCircle />
          </IconButton>
        </IconsRow>
      </TopRow>
      {children}
    </HeaderContainer>
  );
};

export default TopHeader;

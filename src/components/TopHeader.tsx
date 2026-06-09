import React from 'react';
import styled from 'styled-components';
import { Search, Bell, MessageCircle } from 'lucide-react';

const HeaderContainer = styled.div`
  background-color: #003BFF;
  height: 220px;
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
  gap: 12px;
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
  padding: 6px 14px;
  border-radius: 16px;
  font-size: 14px;
  font-weight: 600;
`;

const IconsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`;

const IconButton = styled.button`
  background: none;
  border: none;
  color: #FFFFFF;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  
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
}

const TopHeader: React.FC<TopHeaderProps> = ({ 
  userInitials = 'JS', 
  userLevel = 'Nível 4' 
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
    </HeaderContainer>
  );
};

export default TopHeader;

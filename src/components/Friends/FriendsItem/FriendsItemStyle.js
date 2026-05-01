import styled from "styled-components";

export const Item = styled.li`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 10px;
  margin-bottom: 10px;
`;

export const Status = styled.span`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: ${(props) => (props.$isOnline ? "green" : "red")};
`;

export const Avatar = styled.img`
  width: 48px;
  height: 48px;
`;

export const Name = styled.p`
  font-weight: 500;
`;
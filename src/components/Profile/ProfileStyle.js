import styled from "styled-components";

export const Card = styled.div`
  width: 320px;
  margin: 40px auto;
  border-radius: 20px;
  overflow: hidden;
  text-align: center;
  background: linear-gradient(135deg, #6a11cb, #2575fc);
  border: 1px solid black;
`;

export const Description = styled.div`
  padding: 30px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Avatar = styled.img`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  margin-bottom: 15px;
  object-fit: cover;
  border: 4px solid #f3f3f3;
`;

export const Name = styled.p`
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 5px;
`;

export const Tag = styled.p`
  color: #777;
  margin-bottom: 5px;
`;

export const Location = styled.p`
  color: #aaa;
  font-size: 14px;
`;

export const Stats = styled.ul`
  display: flex;
  justify-content: space-between;
  background: linear-gradient(135deg, #6a11cb, #2575fc);
  list-style: none;
`;

export const StatItem = styled.li`
  flex: 1;
  padding: 15px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;

  &:not(:last-child) {
    border-right: 1px solid #e0e0e0;
  }
`;

export const Label = styled.span`
  font-size: 12px;
  color: #777;
`;

export const Quantity = styled.span`
  font-weight: 700;
  font-size: 16px;
  margin-top: 5px;
`;
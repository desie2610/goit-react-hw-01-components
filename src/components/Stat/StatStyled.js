import styled from "styled-components";

export const Section = styled.section`
  width: 400px;
  margin: 40px auto; /* центр */
  padding: 25px;
  border-radius: 20px;
  background: #ffffff;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  text-align: center;
`;

export const Title = styled.h2`
  margin-bottom: 20px;
  font-size: 22px;
  font-weight: 600;
`;

export const List = styled.ul`
  display: flex;
  justify-content: space-between;
  gap: 10px;
  list-style: none;
  padding: 0;
  margin: 0;
`;

export const Item = styled.li`
  flex: 1;
  padding: 15px 10px;
  border-radius: 12px;
  background: linear-gradient(135deg, #6a11cb, #2575fc);
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

export const Label = styled.span`
  font-size: 13px;
  opacity: 0.8;
`;

export const Percentage = styled.span`
  font-weight: 700;
  font-size: 18px;
  margin-top: 5px;
`;
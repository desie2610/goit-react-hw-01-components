import styled from "styled-components";

export const TableWrapper = styled.div`
  width: 600px;
  margin: 40px auto;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  background: #fff;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

export const Thead = styled.thead`
  background: #4f46e5;
  color: #fff;
`;

export const Th = styled.th`
  padding: 15px;
  font-weight: 600;
  text-transform: uppercase;
  font-size: 14px;
`;



export const Td = styled.td`
  padding: 12px 15px;
  text-align: center;
  font-size: 14px;
  color: #333;
`;
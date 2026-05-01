import PropTypes from "prop-types";
import {TableWrapper, Table, Thead, Th,  Td,} from "./TransactionHistoryStyled";

function TransactionHistory({ items }) {
  return (
    <TableWrapper>
      <Table>
        <Thead>
          <tr>
            <Th>Type</Th>
            <Th>Amount</Th>
            <Th>Currency</Th>
          </tr>
        </Thead>

        <tbody>
          {items.map((item) => (
            <tr>
              <Td>{item.type}</Td>
              <Td>{item.amount}</Td>
              <Td>{item.currency}</Td>
            </tr>
          ))}
        </tbody>
      </Table>
    </TableWrapper>
  );
}

export default TransactionHistory;
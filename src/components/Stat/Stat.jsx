import PropTypes from "prop-types";
import {Section, Title, List, Item, Label, Percentage} from "./StatStyled";

function Statistics({ title, stats }) {
  return (
    <Section>
      {title && <Title>{title}</Title>}

      <List>
        {stats.map((item) => (
          <Item key={item.id}>
            <Label>{item.label}</Label>
            <Percentage>{item.percentage}%</Percentage>
          </Item>
        ))}
      </List>
    </Section>
  );
}

export default Statistics;
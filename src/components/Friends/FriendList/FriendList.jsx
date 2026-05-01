import PropTypes from "prop-types";
import FriendListItem from "../FriendsItem/FriendsItem";
import {List} from "./FriendsStyle";

function FriendList({ friends }) {
  return (
    <List>
      {friends.map((friend) => (
        <FriendListItem key={friend.id} {...friend} />
      ))}
    </List>
  );
}

FriendList.propTypes = {
  friends: PropTypes.arrayOf(PropTypes.object).isRequired,
};

export default FriendList;
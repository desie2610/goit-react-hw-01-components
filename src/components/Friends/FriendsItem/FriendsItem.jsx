import PropTypes from "prop-types";

function FriendListItem({avatar, name, isOnline}) {
  return (
    <li>
      <span
        style={{
          display: "inline-block",
          width: 10,
          height: 10,
          borderRadius: "50%",
          backgroundColor: isOnline ? "green" : "red",
          marginRight: 8,
        }}
      ></span>

      <img src={avatar} alt="User avatar" width="48" />

      <p>{name}</p>
    </li>
  );
}

FriendListItem.propTypes = {
  avatar: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  isOnline: PropTypes.bool.isRequired,
};

export default FriendListItem;
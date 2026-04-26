import Profile from "./components/Profile/Profile";
import user from "./user.json";

import Stat from "./components/Stat/Stat"
import data from "./data.json"

import FriendList from "./components/Friends/FriendList/FriendList";
import friends from "./friends.json";

import TransactionHistory from "./components/TransactionHistory/TransactionHistory";
import transactions from "./transition.json";


function App() {
  return (
    <>
      <Profile
        username={user.username}
        tag={user.tag}
        location={user.location}
        avatar={user.avatar}
        stats={user.stats}
      />
      <Stat
        title="Upload stats"
        stats={data}
      />
       <FriendList friends={friends} />
       <TransactionHistory items={transactions} />
    </>
  );
}

export default App;
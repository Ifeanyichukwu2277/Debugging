import Header from "./components/Header";
import Counter from "./components/Counter";
import UserCard from "./components/UserCard";

function App() {
  const user = {
    name: "Joshua",
    age: 22
  };

  return (
    <div>
      <Header />
      <Counter />
      <UserCard user={user} />
    </div>
  );
}

export default App;
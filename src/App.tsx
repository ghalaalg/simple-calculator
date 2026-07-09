import UserCard, { Alert } from "./simpleComponents";

function App() {
  return (
    <>
      <UserCard username="Raneem" followers={1} />
      <UserCard username="Ghala" followers={67} />

      <Alert message="Saved" type="success" />
      <Alert message="Something went wrong" type="error" />
    </>
  );
}

export default App;

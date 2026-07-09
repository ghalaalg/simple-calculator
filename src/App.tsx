import UserCard, { Alert } from "./simpleComponents";
import Calculator from "./Calculator";

function App() {
  return (
    <>
      {/*<UserCard username="Raneem" followers={1} />
      <UserCard username="Ghala" followers={5} />
      <Alert message="Saved" type="success" />
      <Alert message="Something went wrong" type="error" />*/}
      <Calculator />
    </>
  );
}

export default App;

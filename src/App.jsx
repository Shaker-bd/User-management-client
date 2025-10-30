import { Suspense } from "react";
import Users from "./Components/Users";

function App() {
  const userPromise = fetch("http://localhost:3000/users").then((res) =>
    res.json()
  );
  return (
    <>
      <h1>User Management Client</h1>
      <Suspense>
        <Users userPromise={userPromise}></Users>
      </Suspense>
    </>
  );
}

export default App;

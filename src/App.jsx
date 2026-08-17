import { useState, useEffect, useRef } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useParams,
  Outlet
} from "react-router-dom";

import "./App.css";

// useState
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h2>useState</h2>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>
        +
      </button>
    </>
  );
}

// useEffect
function Effect() {
  useEffect(() => {
    console.log("Loaded");
  }, []);

  return <h2>useEffect</h2>;
}

// useRef
function Ref() {
  const input = useRef();

  return (
    <>
      <h2>useRef</h2>
      <input ref={input} />
      <button onClick={() => input.current.focus()}>
        Focus
      </button>
    </>
  );
}

// Parent → Child
function Child({ name }) {
  return <p>Hello {name}</p>;
}

function Parent() {
  return (
    <>
      <h2>Props</h2>
      <Child name="Tushar" />
    </>
  );
}

// Child → Parent
function Child2({ click }) {
  return <button onClick={click}>Send</button>;
}

function Parent2() {
  const [msg, setMsg] = useState("");

  return (
    <>
      <h2>Callback</h2>
      <Child2 click={() => setMsg("Hello Parent")} />
      <p>{msg}</p>
    </>
  );
}

// useNavigate
function Navigate() {
  const navigate = useNavigate();

  return (
    <button onClick={() => navigate("/about")}>
      Go About
    </button>
  );
}

// useParams
function User() {
  const { id } = useParams();

  return <h2>User: {id}</h2>;
}

// Nested Route
function Dashboard() {
  return (
    <>
      <h2>Dashboard</h2>

      <Link to="profile">Profile</Link>{" "}
      <Link to="settings">Settings</Link>

      <Outlet />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app">

        <h1>React Practice</h1>

        <nav>
          <Link to="/">Home</Link>{" "}
          <Link to="/about">About</Link>{" "}
          <Link to="/user/10">User</Link>{" "}
          <Link to="/dashboard">Dashboard</Link>
        </nav>

        <Counter />
        <hr />

        <Effect />
        <hr />

        <Ref />
        <hr />

        <Parent />
        <hr />

        <Parent2 />
        <hr />

        <Navigate />
        <hr />

        <Routes>
          <Route path="/" element={<h2>Home</h2>} />

          <Route path="/about" element={<h2>About</h2>} />

          <Route path="/user/:id" element={<User />} />

          <Route path="/dashboard" element={<Dashboard />}>
            <Route
              path="profile"
              element={<p>Profile</p>}
            />

            <Route
              path="settings"
              element={<p>Settings</p>}
            />
          </Route>
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;
import React from "react";
import Login from "./pages/login";
import Register from "./pages/Register";
import Sample from './components/sample'
const App = () => {
  return (
    <div>
      <Login />
      <Sample/>
      <Register/>
    </div>
  );
};

export default App;

import { useState } from "react";

const Login = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    const LoginDataPacket = {
      userName: userName,
      password: password,
    };
    console.log("login successfully", LoginDataPacket);
  };
  return (
    <>
      <div>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="userName"
            value={userName}
            placeholder="Enter your username"
            onChange={(e) => setUserName(e.target.value)}
          />
          <br /><br />
          <input
            type="password"
            name="password"
            value={password}
            placeholder="Enter your password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <br />
          <br />
          <button type="submit" className="bg-green-400 p-2 m-3">
            LOGIN
          </button>
        </form>
      </div>
    </>
  );
};

export default Login;

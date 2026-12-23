import React from "react";
import { useState, useEffect } from "react";

const App = () => {
  const [setup, setSetup] = useState("");
  const [delivery, setDelivery] = useState("");
  const [isloading, setIsloading] = useState(false);
  const fetchJokes = async () => {
    setIsloading(true);
    try {
      const response = await fetch(
        "https://v2.jokeapi.dev/joke/Any?blacklistFlags=sexist,explicit&type=twopart",
      );
      const data = await response.json();
      setSetup(data.setup);
      setDelivery(data.delivery);
    } catch (error) {
      console.log("Error fetching Jokes");
      console.log(error.message);
    } finally {
      setIsloading(false);
    }
  };

  useEffect(() => {
    fetchJokes();
    return () => {
      setSetup("");
      setDelivery("");
    };
  }, []);
  return (
    <>
      {isloading ? (
        <h1>loading...</h1>
      ) : (
        <div>
          <div>{setup}</div>
          <div>{delivery}</div>
          
        </div>
      )}
    </>
  );
};

export default App;

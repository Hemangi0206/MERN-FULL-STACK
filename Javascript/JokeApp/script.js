async function getNewJoke() {
  try {
    const response = await fetch(
      "https://v2.jokeapi.dev/joke/Any?blacklistFlags=sexist&type=twopart",
    );

    const data = await response.json();
    console.log(response.status,response.statusText);
    console.log(response.ok);
    if (data.error) {
      throw new Error(data.message);
    }

    document.getElementById("setup").innerText = data.setup;
    document.getElementById("delivery").innerText = data.delivery;
  } catch (e) {
    console.log(e.message);
  } finally {
    console.log("API calling Done");
  }
}

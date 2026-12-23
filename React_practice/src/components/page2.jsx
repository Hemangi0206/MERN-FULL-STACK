const Page2 = () => {
  const data = [{
    name:'hemangi',
    age:19,
    city:'indore'
  }]

  return (
    <div>
      <h1>name:{data[0].name}</h1>
      <p>age:{data[0].age}</p>
    </div>
  );
};

export default Page2;

const Register = () => {
  function takeinput(e){
    console.log(e.target.value)
    console.log(e.target)
    console.log(e.type)
    console.log(e.currentTarget)
  }
  let a= 10
  let b=11
    return (
    <>
      <div>Register</div>
      <input type="text" name="sometext" onChange={takeinput} />
       {a===10&& b===11?<p>Value of a is {a}</p>:
      <p>A for apple</p>}
      {console.log(a)}
    </>
  );
};

export default Register;

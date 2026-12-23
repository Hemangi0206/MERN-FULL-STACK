const Student = () => {
  const studentData = [
    {
      name: "ABC",
      subject: "html",
    },
    {
      name: "CDE",
      subject: "css",
    },
    {
      name: "EFG",
      subject: "bootstrap",
    },
    {
      name: "HIJ",
      subject: "react",
    },
  ];
  return (
    <>
      <div>Student</div>
      <ul>
        {studentData.map((item, idx) => (
          <li key={idx}>
            {item.name} learning {item.subject}
          </li>
        ))}
      </ul>
    </>
  );
};

export default Student;

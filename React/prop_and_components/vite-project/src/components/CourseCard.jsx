const CourseCard = ({ Course }) => {
  return (
    <>
      <div className="border m-3 p-5 rounded">
        <div>CourseCard</div>
        <p>
          <span>Course Name: </span>
          <span>{Course.Cname}</span>
        </p>
        <p>
          <span>Duration: </span>
          <span>{Course.Cduration}</span>
        </p>
      </div>
    </>
  );
};
export default CourseCard;

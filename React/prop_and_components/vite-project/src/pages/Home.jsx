import StudentDetails from "../components/StudentDetails";
import CourseCard from "../components/CourseCard";
const Home = () => {
  const Course = {
    Cname: "Java Full Stack Development",
    Cduration: "200 hrs",
  };
  return (
    <>
      <div>This is Home page</div>
      <StudentDetails Name="ABCD" Age="24" />
      <StudentDetails Name="FGHI" Age="24" />
      <StudentDetails Name="JLM" Age="24" />
      <CourseCard Course = {Course}/>
    </>
  );
};
export default Home;

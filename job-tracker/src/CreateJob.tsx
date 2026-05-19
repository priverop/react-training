import { Link } from "react-router";
import JobForm from "./JobForm";

export default function CreateJob({ handleForm }: { handleForm: Function }) {
  return (
    <>
      <h4>Create Application Job</h4>
      <Link to="/">Back</Link>
      <JobForm handleForm={handleForm} />
    </>
  );
}

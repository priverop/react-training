import { Link } from "react-router";
import type { JobProps } from "./Job";
import Job from "./Job";

export default function ViewJobs({
  jobs,
  handleRemove,
}: {
  jobs: JobProps[];
  handleRemove: (id: number) => void;
}) {
  const listJobs = jobs.map((job) => (
    <Job handleRemove={handleRemove} key={job.id} props={job} />
  ));

  return (
    <>
      <Link to="/new">Create new</Link>
      <div className="my-5">{listJobs}</div>
    </>
  );
}

import type { JobProps } from "./Job";
import Job from "./Job";

export default function ViewJobs({ jobs }: { jobs: JobProps[] }) {
  const listJobs = jobs.map((job) => <Job key={job.id} {...job} />);

  return (
    <>
      <a href="/new">Create new</a>
      <div className="my-5">{listJobs}</div>
    </>
  );
}

import { Link, useParams } from "react-router";
import JobForm from "./JobForm";
import type { JobProps } from "./Job";

export default function EditJob({
  jobs,
  handleForm,
}: {
  jobs: JobProps[];
  handleForm: (id: number, data: JobProps) => void;
}) {
  const jobId = useParams().id;
  const job = jobs.find((job) => job.id == Number(jobId));
  if (!job) return <p>Job not found.</p>;

  const { id, date, ...rest } = job;

  return (
    <>
      <h4>Edit Application Job</h4>
      <Link to="/">Back</Link>
      <JobForm
        handleForm={(data: JobProps) => handleForm(id, data)}
        defaultValues={rest}
      />
    </>
  );
}

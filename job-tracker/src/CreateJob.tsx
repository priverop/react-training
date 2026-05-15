import { useForm, type SubmitHandler } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import type { JobStatus } from "./Job";

type FormValues = {
  company: string;
  title: string;
  salary: number | null;
  status: JobStatus;
  url: string | null;
  notes: string | null;
};

export default function CreateJob({ handleForm }: { handleForm: Function }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();
  const navigate = useNavigate();
  const onSubmit: SubmitHandler<FormValues> = (data) => {
    handleForm(data);
    navigate("/");
  };

  console.error(errors);
  return (
    <>
      <h4>Create Application Job</h4>
      <Link to="/">Back</Link>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          {...register("company", { required: true })}
          type="text"
          placeholder="Company name..."
        />
        <input
          {...register("title", { required: true })}
          type="text"
          placeholder="Job title..."
        />
        <input {...register("salary")} type="number" placeholder="Salary..." />
        <select {...register("status", { required: true })}>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
        <input {...register("url")} type="url" placeholder="Job url..." />
        <textarea {...register("notes")} placeholder="Notes..."></textarea>
        <input type="submit" value="Send" />
      </form>
    </>
  );
}

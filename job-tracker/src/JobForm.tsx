import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "react-router";
import type { JobProps, JobStatus } from "./Job";

type FormValues = {
  company: string;
  notes?: string;
  salary?: number;
  status: JobStatus;
  title: string;
  url?: string;
};

export default function JobForm({
  handleForm,
  defaultValues,
}: {
  handleForm: Function;
  defaultValues?: FormValues;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ defaultValues });

  const navigate = useNavigate();
  const onSubmit: SubmitHandler<FormValues> = (data) => {
    handleForm(data);
    navigate("/");
  };

  console.error(errors);

  return (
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
  );
}

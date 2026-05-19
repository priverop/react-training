import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "react-router";
import type { JobProps } from "./Job";

export type FormValues = Omit<JobProps, "id" | "date">;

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

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        {...register("company", { required: "Company is required" })}
        type="text"
        placeholder="Company name..."
      />
      {errors.company && <span role="alert">{errors.company.message}</span>}
      <input
        {...register("title", { required: "Title is required" })}
        type="text"
        placeholder="Job title..."
      />
      {errors.title && <span role="alert">{errors.title.message}</span>}
      <input
        {...register("salary", { valueAsNumber: true })}
        type="number"
        placeholder="Salary..."
      />
      <select {...register("status", { required: "Status is required" })}>
        <option value="">Select status...</option>
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Offer">Offer</option>
        <option value="Rejected">Rejected</option>
      </select>
      {errors.status && <span role="alert">{errors.status.message}</span>}
      <input
        {...register("url", {
          pattern: {
            value: /^https?:\/\/.+\..+/,
            message: "Must be a valid URL",
          },
        })}
        type="url"
        placeholder="Job url..."
      />
      {errors.url && <span role="alert">{errors.url.message}</span>}
      <textarea {...register("notes")} placeholder="Notes..."></textarea>
      <input type="submit" value="Send" />
    </form>
  );
}

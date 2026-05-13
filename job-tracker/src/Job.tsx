import dayjs from "dayjs";

type JobStatus = "Applied" | "Interview" | "Offer" | "Rejected";

export type JobProps = {
  id: number;
  company: string;
  title: string;
  status: JobStatus; // TODO: add possibilities
  date: Date;
};

export default function Job(props: JobProps) {
  return (
    <div>
      <h2>{props.title}</h2>
      <h3>{props.company}</h3>
      <p>
        <span>{props.status}</span> -{" "}
        <span>{dayjs(props.date).format("DD/MM/YYYY")}</span>
      </p>
    </div>
  );
}

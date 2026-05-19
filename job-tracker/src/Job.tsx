import dayjs from "dayjs";
import { Link } from "react-router";

export type JobStatus = "Applied" | "Interview" | "Offer" | "Rejected";

export type JobProps = {
  id: number;
  company: string;
  date: Date;
  notes?: string;
  salary?: number;
  status: JobStatus;
  title: string;
  url?: string;
};

const statusClass: Record<JobStatus, string> = {
  Applied: "badge badge-applied",
  Interview: "badge badge-interview",
  Offer: "badge badge-offer",
  Rejected: "badge badge-rejected",
};

export default function Job({
  props,
  handleRemove,
}: {
  props: JobProps;
  handleRemove: Function;
}) {
  return (
    <article className="job-card">
      <div>
        <h2>Title: {props.title}</h2>
        <p>Company: {props.company}</p>
        {props.salary ? <p>Salary: {props.salary}$</p> : null}
        {props.url && <p>Url: {props.url}</p>}
        {props.notes && <p>Notes: {props.notes}</p>}
      </div>
      <div className="job-meta">
        <span className={statusClass[props.status]}>{props.status}</span>
        <span className="job-date">
          {dayjs(props.date).format("DD/MM/YYYY")}
        </span>
        <Link to={`${props.id}/edit`}>Edit</Link>
        <button onClick={() => handleRemove(props.id)}>Remove</button>
      </div>
    </article>
  );
}

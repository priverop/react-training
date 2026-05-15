import dayjs from "dayjs";

export type JobStatus = "Applied" | "Interview" | "Offer" | "Rejected";

export type JobProps = {
  id: number;
  company: string;
  date: Date;
  notes: string;
  salary: number;
  status: JobStatus;
  title: string;
  url: string;
};

const statusClass: Record<JobStatus, string> = {
  Applied: "badge badge-applied",
  Interview: "badge badge-interview",
  Offer: "badge badge-offer",
  Rejected: "badge badge-rejected",
};

export default function Job(props: JobProps) {
  return (
    <article className="job-card">
      <div>
        <h2>Title: {props.title}</h2>
        <p>Company: {props.company}</p>
        <p>Salary: {props.salary}$</p>
        <p>Url: {props.url}</p>
        <p>Notes: {props.notes}</p>
      </div>
      <div className="job-meta">
        <span className={statusClass[props.status]}>{props.status}</span>
        <span className="job-date">
          {dayjs(props.date).format("DD/MM/YYYY")}
        </span>
      </div>
    </article>
  );
}

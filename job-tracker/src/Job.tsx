import dayjs from "dayjs";

type JobStatus = "Applied" | "Interview" | "Offer" | "Rejected";

export type JobProps = {
  id: number;
  company: string;
  title: string;
  status: JobStatus; // TODO: add possibilities
  date: Date;
};

const statusColors: Record<JobStatus, string> = {
  Applied: "bg-blue-100 text-blue-700",
  Interview: "bg-yellow-100 text-yellow-700",
  Offer: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-600",
};

export default function Job(props: JobProps) {
  return (
    <div className="flex w-4/5 mx-auto items-start justify-between rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <div>
        <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">
          {props.title}
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">{props.company}</p>
      </div>
      <div className="flex flex-col items-end gap-1">
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[props.status]}`}
        >
          {props.status}
        </span>
        <span className="text-xs text-gray-400">{dayjs(props.date).format("DD/MM/YYYY")}</span>
      </div>
    </div>
  );
}

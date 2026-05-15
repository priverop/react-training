import { useState } from "react";
import Job from "./Job";
import type { JobProps } from "./Job";
import "./App.css";

function App() {
  const [jobs, setJobs] = useState<JobProps[]>([
    {
      id: 0,
      company: "company1",
      title: "job1",
      status: "Applied",
      date: new Date(),
    },
  ]);

  const listJobs = jobs.map((job) => <Job key={job.id} {...job} />);

  return (
    <>
      <h1>Job Application Tracker</h1>
      <a href="/new">Create new</a>
      <div className="my-5">{listJobs}</div>
    </>
  );
}

export default App;

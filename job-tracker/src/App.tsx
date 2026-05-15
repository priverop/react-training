import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router";

import type { JobProps } from "./Job";
import CreateJob from "./CreateJob.tsx";
import "./App.css";
import ViewJobs from "./ViewJobs";

function App() {
  const [jobs, setJobs] = useState<JobProps[]>(() => {
    const saved = localStorage.getItem("jobs");
    return saved
      ? JSON.parse(saved).map((j: JobProps) => ({
          ...j,
          date: new Date(j.date),
        })) // convert string to Date
      : [];
  });
  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  function handleForm(job: JobProps) {
    setJobs([...jobs, { ...job, id: jobs.length, date: new Date() }]);
  }

  return (
    <>
      <h1>Job Application Tracker</h1>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ViewJobs jobs={jobs} />} />
          <Route path="/new" element={<CreateJob handleForm={handleForm} />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

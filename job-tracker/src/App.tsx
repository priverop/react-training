import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router";

import type { JobProps } from "./Job";
import CreateJob from "./CreateJob.tsx";
import EditJob from "./EditJob.tsx";
import ViewJobs from "./ViewJobs";
import "./App.css";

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

  function handleRemove(job_id: number) {
    setJobs(jobs.filter((job) => job.id != job_id));
  }

  return (
    <>
      <h1>Job Application Tracker</h1>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={<ViewJobs jobs={jobs} handleRemove={handleRemove} />}
          />
          <Route path="/new" element={<CreateJob handleForm={handleForm} />} />
          <Route
            path="/:id/edit"
            element={<EditJob handleForm={handleForm} jobs={jobs} />}
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

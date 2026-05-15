import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router";

import type { JobProps } from "./Job";
import CreateJob from "./CreateJob.tsx";
import "./App.css";
import ViewJobs from "./ViewJobs";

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

  return (
    <>
      <h1>Job Application Tracker</h1>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ViewJobs jobs={jobs} />} />
          <Route path="/new" element={<CreateJob />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

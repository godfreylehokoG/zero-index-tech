"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Job } from "./jobs";

export default function OpportunitiesList({ jobs }: { jobs: Job[] }) {
  const [query, setQuery] = useState("");
  const [pageSize, setPageSize] = useState<5 | 10>(5);
  const [page, setPage] = useState(1);

  const filteredJobs = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return jobs;

    return jobs.filter((job) =>
      [job.title, job.workMode, job.location, job.team, job.employmentType, job.summary]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [jobs, query]);

  const pageCount = Math.ceil(filteredJobs.length / pageSize);
  const currentPage = Math.min(page, Math.max(pageCount, 1));
  const visibleJobs = filteredJobs.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  function updateQuery(value: string) {
    setQuery(value);
    setPage(1);
  }

  function updatePageSize(value: string) {
    setPageSize(Number(value) as 5 | 10);
    setPage(1);
  }

  return (
    <div className="opportunities-browser">
      <div className="opportunities-controls">
        <label className="role-search">
          <span className="visually-hidden">Search open roles</span>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>
          <input type="search" value={query} onChange={(event) => updateQuery(event.target.value)} placeholder="Search roles, location or work mode" />
        </label>
        <label className="page-size-control"><span>Show</span><select value={pageSize} onChange={(event) => updatePageSize(event.target.value)}><option value={5}>5</option><option value={10}>10</option></select><span>per page</span></label>
      </div>

      <div className="roles-count" aria-live="polite">{filteredJobs.length} {filteredJobs.length === 1 ? "role" : "roles"}{query.trim() ? " found" : " available"}</div>

      {visibleJobs.length > 0 ? (
        <div className="role-list">
          {visibleJobs.map((job) => (
            <Link className="role-card" href={`/careers/opportunities/${job.slug}`} key={job.slug}>
              <span className="role-title">{job.title}</span>
              <span className="role-meta"><span>{job.workMode}</span>{job.location !== job.workMode && <span>{job.location}</span>}</span>
              <span className="role-arrow" aria-hidden="true">-&gt;</span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="roles-empty" role="status">
          <span className="empty-mark" aria-hidden="true">—</span>
          <h3>{jobs.length === 0 ? "No open vacancies right now." : "No roles match that search."}</h3>
          <p>{jobs.length === 0 ? "We don’t have advertised roles at the moment. Check back soon, or send us an open application." : "Try a different title, location or work arrangement."}</p>
          {jobs.length === 0 && <a href="mailto:hello@zeroindex.co.za?subject=Open%20application%20%E2%80%94%20Zero%20Index">Send an open application <span aria-hidden="true">-&gt;</span></a>}
        </div>
      )}

      {pageCount > 1 && (
        <nav className="role-pagination" aria-label="Open role pages">
          <span>Page {currentPage} of {pageCount}</span>
          <div><button type="button" onClick={() => setPage((previous) => Math.max(previous - 1, 1))} disabled={currentPage === 1}>Previous</button><button type="button" onClick={() => setPage((previous) => Math.min(previous + 1, pageCount))} disabled={currentPage === pageCount}>Next</button></div>
        </nav>
      )}
    </div>
  );
}

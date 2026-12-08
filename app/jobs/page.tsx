import { Suspense } from "react";
import JobsBoard from "./JobsBoard";

/* The board reads ?q= via useSearchParams, which Next requires to sit inside a
   Suspense boundary.

   The boundary lives here rather than in app/jobs/layout.tsx on purpose. A
   layout-level boundary wraps every /jobs/* route, so each one started
   streaming with a 200 before its page ran — and a closed role's notFound()
   could then only add a noindex tag instead of returning a real 404 (see
   "The HTTP contract" in Next's streaming guide). Google treated those as soft
   404s. Scoped to the board, /jobs/[id] and the landing pages return proper
   status codes. */
export default function JobsPage() {
  return (
    <Suspense>
      <JobsBoard />
    </Suspense>
  );
}

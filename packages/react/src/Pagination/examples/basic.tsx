/** Page buttons that change what is shown. */
import { Pagination } from "@parfait-ui/react";
import { useState } from "react";

export function ProjectPages(props: { pageCount: number; defaultPage?: number }) {
  const [page, setPage] = useState(props.defaultPage ?? 1);
  return <Pagination aria-label="Pages of projects" page={page} pageCount={props.pageCount} onChange={setPage} />;
}

/** Pages with their own address, so they can be shared. */
import { Pagination } from "@parfait-ui/react";

export function ArticlePages(props: { page: number }) {
  return <Pagination page={props.page} pageCount={5} getHref={(page) => `/articles?page=${page}`} />;
}

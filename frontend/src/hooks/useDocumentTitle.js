import { useEffect } from "react";

/** Set the browser tab title for a screen (helps screen-reader users and history navigation). */
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Eventra` : "Eventra — Event Registration";
  }, [title]);
}

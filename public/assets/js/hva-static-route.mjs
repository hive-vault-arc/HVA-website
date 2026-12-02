import { I as useEffect } from '/assets/animate/react.861X9C4t.mjs';

export const queryParamNames = [];

export default function StaticPage() {
  useEffect(() => {
    if (window.hvaStaticPage?.(location.pathname)) location.reload();
  }, []);
  return null;
}

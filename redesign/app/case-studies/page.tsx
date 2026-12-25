import { permanentRedirect } from "next/navigation";

// The project collection has one public index. Individual case study URLs remain available.
export default function Page() { permanentRedirect("/work"); }

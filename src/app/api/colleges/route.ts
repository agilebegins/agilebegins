import { searchColleges } from "@/lib/collegeDirectory";

export const dynamic = "force-dynamic";

export function GET(request: Request): Response {
  const query = new URL(request.url).searchParams.get("q") ?? "";
  return Response.json(searchColleges(query));
}

import { buildLog } from "@/data/build-log";

export const dynamic = "force-static";

export function GET() {
  return Response.json(buildLog);
}

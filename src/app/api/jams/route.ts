import { run, ok } from "@/lib/http";
import { jamService } from "@/services/jamService";

export const dynamic = "force-dynamic";

export async function GET() {
  return run(async () => ok({ jams: await jamService.listPublic() }));
}

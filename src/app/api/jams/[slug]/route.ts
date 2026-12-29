import { run, ok } from "@/lib/http";
import { jamService } from "@/services/jamService";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: RouteContext<"/api/jams/[slug]">
) {
  return run(async () => {
    const { slug: identifier } = await params;
    const jam = await jamService.findPublicByIdentifier(identifier);
    return ok({
      jam: {
        ...jam,
        _id: jam._id.toString(),
        createdAt: jam.createdAt.toISOString(),
        updatedAt: jam.updatedAt.toISOString(),
      },
    });
  });
}

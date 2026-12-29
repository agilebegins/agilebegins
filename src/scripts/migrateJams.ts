import { connectDB } from "@/lib/mongodb";
import { COLLECTIONS } from "@/lib/constants";
import { loadEnv } from "./loadEnv";

async function main(): Promise<void> {
  const db = await connectDB();
  const collection = db.collection(COLLECTIONS.JAMS);
  const jams = await collection.find({}).toArray();
  let migrated = 0;

  for (const jam of jams) {
    const title = jam.title ?? jam.heading;
    const categoryTag = jam.categoryTag ?? jam.category;
    if (typeof title !== "string" || typeof categoryTag !== "string") {
      throw new Error(`Jam ${jam._id} is missing a title or category.`);
    }

    await collection.updateOne(
      { _id: jam._id },
      {
        $set: {
          title,
          categoryTag,
          tagline: jam.tagline ?? "",
          skillLevelBadge: jam.skillLevelBadge ?? null,
          roadmap: jam.roadmap ?? [],
          takeaways: jam.takeaways ?? [],
          codeSnippet: jam.codeSnippet ?? null,
          attendeeCountText: jam.attendeeCountText ?? null,
          ctaText: jam.ctaText ?? null,
          ctaLink: jam.ctaLink ?? null,
          discordAccess: jam.discordAccess ?? "Shared after you join",
        },
        $unset: { heading: "", category: "" },
      }
    );
    migrated += 1;
  }

  console.log(`Jam migration complete: ${migrated} record(s) checked.`);
}

loadEnv();

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(
      "Jam migration failed:",
      error instanceof Error ? error.message : error
    );
    process.exit(1);
  });

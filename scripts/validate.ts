import { readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { nodeSchema } from "../src/schema/node";
import { allNodes } from "../content";

const CONTENT_DIR = join(import.meta.dirname, "..", "content");

function contentFilesOnDisk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...contentFilesOnDisk(full));
    else if (entry.name.endsWith(".ts") && entry.name !== "index.ts")
      out.push(relative(CONTENT_DIR, full));
  }
  return out;
}

let errors = 0;
let warnings = 0;

const ids = new Set<string>();
for (const node of allNodes) {
  const result = nodeSchema.safeParse(node);
  if (!result.success) {
    errors++;
    console.error(`ERROR [${node?.id ?? "unknown"}]:`);
    for (const issue of result.error.issues) {
      console.error(`  ${issue.path.join(".")}: ${issue.message}`);
    }
    continue;
  }
  if (ids.has(node.id)) {
    errors++;
    console.error(`ERROR: duplicate node id "${node.id}"`);
  }
  ids.add(node.id);
}

for (const node of allNodes) {
  const refs = [
    ...node.serves,
    ...node.suppliedBy,
    ...node.relationships.map((r) => r.to),
  ];
  for (const ref of refs) {
    if (!ids.has(ref)) {
      warnings++;
      console.warn(
        `WARN [${node.id}]: references "${ref}" which has no node yet`,
      );
    }
  }
}

const filesOnDisk = contentFilesOnDisk(CONTENT_DIR);
if (filesOnDisk.length !== allNodes.length) {
  errors++;
  console.error(
    `ERROR: ${filesOnDisk.length} content file(s) on disk but ${allNodes.length} node(s) registered in content/index.ts`,
  );
}

console.log(
  `\n${allNodes.length} node(s) validated: ${errors} error(s), ${warnings} warning(s) (unresolved refs are expected while content is incomplete)`,
);
process.exit(errors > 0 ? 1 : 0);

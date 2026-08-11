import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { SECRET_TAG } from "@/lib/cacheTags";
import ShowSecret from "./ShowSecret";

type Timestamp = string;

interface Secret {
  id: string;
  name: string;
  description?: string;
  cron: string;
  is_active: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

async function getSecrets(): Promise<Secret[]> {
  const response = await fetch(`${process.env.API_URL}/secrets`, {
    next: { tags: [SECRET_TAG] },
  });
  if (!response.ok) {
    throw new Error("Failed to fetch secrets");
  }
  return response.json();
}

export async function SecretsTable() {
  const secrets: Secret[] = await getSecrets();

  return (
    <Table className="text-base">
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Schedule</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {secrets.map((secret) => (
          <TableRow key={secret.name}>
            <TableCell>{secret.name}</TableCell>
            <TableCell>{secret.description || "No description"}</TableCell>
            <TableCell>{secret.cron}</TableCell>
            <TableCell>
              {secret.is_active ? (
                <ShowSecret secretId={secret.id} />
              ) : (
                "Inactive"
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

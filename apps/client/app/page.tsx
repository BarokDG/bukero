import { SecretsForm } from "./ui/SecretsForm";
import { SecretsTable } from "./ui/SecretsTable";

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto p-4">
      <h1>Bukero</h1>
      <div className="flex flex-col gap-8">
        <SecretsForm />
        <SecretsTable />
      </div>
    </main>
  );
}

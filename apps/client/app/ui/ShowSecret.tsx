"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

function ShowSecretButton({ secretId }: { secretId: string }) {
  const [secret, setSecret] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleClick = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `${process.env.API_URL}/secrets/${secretId}`,
      );
      if (!response.ok) {
        throw new Error("Failed to fetch secret");
      }
      const data = await response.json();
      setSecret(data.secret);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button onClick={handleClick} disabled={loading}>
            Show Secret
          </Button>
        }
      />
      <DialogContent>
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : (
          <p>{secret}</p>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default ShowSecretButton;

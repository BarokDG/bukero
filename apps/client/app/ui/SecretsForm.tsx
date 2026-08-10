"use client";

import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createSecret } from "../actions";
import { useActionState } from "react";

export function SecretsForm() {
  const [state, formAction, pending] = useActionState(createSecret, null);

  return (
    <form action={formAction}>
      <FieldGroup>
        <FieldSet>
          <FieldLegend>Secrets Form</FieldLegend>
          <FieldGroup className="max-w-md">
            <Field>
              <FieldLabel htmlFor="name">Name</FieldLabel>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="Instagram"
                required
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="secret">Value</FieldLabel>
              <Input
                id="secret"
                name="secret"
                type="password"
                placeholder="password123"
                required
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="description">Description</FieldLabel>
              <Input
                id="description"
                name="description"
                type="text"
                placeholder="This is my Instagram account password"
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="cron">Cron</FieldLabel>
              <Input
                id="cron"
                name="cron"
                type="text"
                placeholder="0 0 * * *"
                required
              />
            </Field>
          </FieldGroup>
        </FieldSet>
        <Field orientation="horizontal">
          <Button type="submit" disabled={pending}>
            {pending ? "Adding..." : "Add Secret"}
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}

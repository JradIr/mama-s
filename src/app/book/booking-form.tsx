"use client";

import { useActionState } from "react";
import { createBooking, type BookingState } from "@/app/book/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { OpenSlot } from "@/lib/slots";

type SessionTypeOption = {
  id: string;
  name: string;
  durationMinutes: number;
};

export function BookingForm({
  sessionTypes,
  slots,
  selectedTypeId,
}: {
  sessionTypes: SessionTypeOption[];
  slots: OpenSlot[];
  selectedTypeId: string;
}) {
  const [state, formAction, pending] = useActionState<BookingState, FormData>(
    createBooking,
    {},
  );

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="sessionTypeId" value={selectedTypeId} />

      <fieldset className="space-y-3">
        <legend className="text-sm font-medium">Available times</legend>
        {slots.length === 0 ? (
          <p className="rounded-lg border border-dashed border-border px-4 py-6 text-sm text-muted-foreground">
            No open times on this day. Try another date.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {slots.map((slot) => (
              <label
                key={slot.startsAtIso}
                className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-primary-foreground"
              >
                <input
                  type="radio"
                  name="startsAt"
                  value={slot.startsAtIso}
                  required
                  className="sr-only"
                />
                {slot.timeLabel}
              </label>
            ))}
          </div>
        )}
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="clientName">Your name</Label>
          <Input id="clientName" name="clientName" required minLength={2} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="clientEmail">Email</Label>
          <Input
            id="clientEmail"
            name="clientEmail"
            type="email"
            required
            pattern=".+@[gG][mM][aA][iI][lL]\.com"
            title="Please use a Gmail address (@gmail.com)"
            placeholder="name@gmail.com"
            autoComplete="email"
          />
          <p className="text-xs text-stone-500">Gmail addresses only (@gmail.com).</p>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="clientPhone">Phone (optional)</Label>
        <Input id="clientPhone" name="clientPhone" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Anything I should know? (optional)</Label>
        <Textarea id="notes" name="notes" rows={4} />
      </div>

      {state.error ? (
        <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {state.error}
        </p>
      ) : null}

      <Button type="submit" disabled={pending || slots.length === 0} className="h-11 w-full sm:h-8 sm:w-auto">
        {pending ? "Sending request…" : "Request this time"}
      </Button>
      <p className="text-xs text-muted-foreground">
        {sessionTypes.find((type) => type.id === selectedTypeId)?.durationMinutes}-minute
        session. You will get an email when it is confirmed.
      </p>
    </form>
  );
}

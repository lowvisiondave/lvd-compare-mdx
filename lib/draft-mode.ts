"use server";

import { draftMode } from "next/headers";

export async function toggleDraftMode(enabled: boolean) {
  const draft = await draftMode();
  if (enabled) {
    draft.enable();
  } else {
    draft.disable();
  }
}

import { describe, expect, it } from "vitest";

import { canSendGuestMessage, GUEST_MESSAGE_LIMIT, nextGuestMessageCount, remainingGuestMessages } from "@/lib/guest-trial";

describe("Guest message allowance", () => {
  it("allows exactly two guest messages", () => {
    let used = 0;
    expect(GUEST_MESSAGE_LIMIT).toBe(2);
    expect(canSendGuestMessage(used)).toBe(true);
    used = nextGuestMessageCount(used);
    expect(remainingGuestMessages(used)).toBe(1);
    expect(canSendGuestMessage(used)).toBe(true);
    used = nextGuestMessageCount(used);
    expect(remainingGuestMessages(used)).toBe(0);
    expect(canSendGuestMessage(used)).toBe(false);
  });

  it("never raises the used count above two", () => {
    expect(nextGuestMessageCount(2)).toBe(2);
    expect(nextGuestMessageCount(8)).toBe(2);
  });
});

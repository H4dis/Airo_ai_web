export const GUEST_MESSAGE_LIMIT = 2;

export function canSendGuestMessage(usedMessages: number): boolean {
  return usedMessages >= 0 && usedMessages < GUEST_MESSAGE_LIMIT;
}

export function remainingGuestMessages(usedMessages: number): number {
  return Math.max(0, GUEST_MESSAGE_LIMIT - Math.max(0, usedMessages));
}

export function nextGuestMessageCount(usedMessages: number): number {
  return Math.min(GUEST_MESSAGE_LIMIT, Math.max(0, usedMessages) + 1);
}

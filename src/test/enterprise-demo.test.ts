import { describe, expect, it } from "vitest";
import { initialMembers, inviteDemoMember, totalDemoUsage } from "@/lib/enterprise-demo";

describe("organization preview", () => {
  it("adds an email invitation as pending without granting active membership", () => {
    const result = inviteDemoMember(initialMembers, " New.Member@Example.com ", "محتوا", "کارشناس");
    expect(result.error).toBeUndefined();
    expect(result.members.at(-1)).toEqual({ email: "new.member@example.com", name: "عضو جدید", department: "محتوا", role: "کارشناس", status: "pending", usage: 0 });
  });
  it("rejects duplicate email invitations regardless of capitalization", () => {
    const result = inviteDemoMember(initialMembers, "N.AHMADI@example.com", "فنی", "مدیر");
    expect(result.error).toBeDefined();
    expect(result.members).toHaveLength(4);
  });
  it("rejects an invalid email without adding a member", () => {
    const result = inviteDemoMember(initialMembers, "invalid", "فنی", "کارشناس");
    expect(result.error).toBeDefined();
    expect(result.members).toHaveLength(4);
  });
  it("aggregates usage from all members and a pending invitation adds no usage", () => {
    expect(totalDemoUsage(initialMembers)).toBe(3200);
    const result = inviteDemoMember(initialMembers, "new@example.com", "فنی", "کارشناس");
    expect(totalDemoUsage(result.members)).toBe(3200);
  });
});
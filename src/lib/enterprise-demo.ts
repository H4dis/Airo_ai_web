export type DemoMember = { email: string; name: string; department: string; role: string; status: "active" | "pending"; usage: number };

export const initialMembers: DemoMember[] = [
  { name: "نیلوفر احمدی", email: "n.ahmadi@example.com", department: "مدیریت", role: "مدیر", status: "active", usage: 1280 },
  { name: "علی رضایی", email: "a.rezaei@example.com", department: "بازاریابی", role: "کارشناس", status: "active", usage: 960 },
  { name: "سارا کریمی", email: "s.karimi@example.com", department: "محتوا", role: "کارشناس", status: "active", usage: 640 },
  { name: "رضا محمدی", email: "r.mohammadi@example.com", department: "فنی", role: "کارشناس", status: "active", usage: 320 },
];

export function inviteDemoMember(members: DemoMember[], email: string, department: string, role: string): { members: DemoMember[]; error?: string } {
  const normalized = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) return { members, error: "ایمیل معتبر وارد کنید." };
  if (members.some((member) => member.email.toLowerCase() === normalized)) return { members, error: "این ایمیل قبلاً در فهرست اعضا ثبت شده است." };
  return { members: [...members, { email: normalized, name: "عضو جدید", department: department.trim() || "عمومی", role, status: "pending", usage: 0 }] };
}

export function totalDemoUsage(members: DemoMember[]) {
  return members.reduce((total, member) => total + member.usage, 0);
}
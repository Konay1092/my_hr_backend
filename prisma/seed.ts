

import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function seed() {
  console.log("🌱 Running Prisma TS seed...");

  /* ---------- 1) Modules (system-level) ---------- */
  const modules = [
    "users",
    "system_roles",
    "organization",
    "reporting",
    "plan",
    "employee_management",
    "project_management",
    "tasks_management",
    "attendance",
    "payroll",
    "announce",
    "wallet",
  ];

  for (const name of modules) {
    await prisma.module.upsert({
      where: { name },
      update: {},
      create: { name, description: `${name} module` },
    });
  }

  /* ---------- 2) Permissions (for each module x actions) ---------- */
  const actions = ["create", "read", "update", "delete"] as const;
  const dbModules = await prisma.module.findMany();

  for (const mod of dbModules) {
    for (const action of actions) {
      await prisma.permission.upsert({
        where: {
          moduleId_action: {
            moduleId: mod.id,
            action,
          },
        },
        update: {},
        create: {
          moduleId: mod.id,
          action,
          description: `${action} ${mod.name}`,
        },
      });
    }
  }

  /* ---------- 3) System roles ---------- */
  const systemRoles = ["SYSTEM_ADMIN", "SYSTEM_MANAGER", "SYSTEM_AUDITOR"];
  const systemRoleIds: Record<string, number> = {};
  for (const r of systemRoles) {
    const role = await prisma.systemRole.upsert({
      where: { name: r },
      update: {},
      create: { name: r, description: `${r} role` },
    });
    systemRoleIds[r] = role.id;
  }

  /* Grant full permissions to SYSTEM_ADMIN (system scope) */
  const allPermissions = await prisma.permission.findMany();
  for (const perm of allPermissions) {
    await prisma.systemRolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: systemRoleIds["SYSTEM_ADMIN"],
          permissionId: perm.id,
        },
      },
      update: {},
      create: {
        roleId: systemRoleIds["SYSTEM_ADMIN"],
        permissionId: perm.id,
      },
    });
  }

  /* ---------- 4) Super admin system user ---------- */
  const superEmail = "superadmin@system.com";
  const hash = await bcrypt.hash("123456", 10);

  const superAdmin = await prisma.systemUser.upsert({
    where: { email: superEmail },
    update: {},
    create: {
      name: "Super Admin",
      email: superEmail,
      passwordHash: hash,
    },
  });

  /* Attach role to super admin */
  await prisma.systemUserRole.upsert({
    where: {
      userId_roleId: {
        userId: superAdmin.id,
        roleId: systemRoleIds["SYSTEM_ADMIN"],
      },
    },
    update: {},
    create: {
      userId: superAdmin.id,
      roleId: systemRoleIds["SYSTEM_ADMIN"],
    },
  });

  /* ---------- 5) Organization & allowed modules ---------- */
  const org = await prisma.organization.upsert({
    where: { name: "TechNova Corporation" },
    update: {},
    create: {
      name: "TechNova Corporation",
      description: "Example org",
      plan: "pro",
      createdById: superAdmin.id,
    },
  });

  // Clear existing allowed modules and re-add
  await prisma.organizationAllowedModule.deleteMany({ where: { organizationId: org.id } });

  const planModules = [
    "employee_management",
    "project_management",
    "tasks_management",
    "attendance",
    "payroll",
    "announce",
    "wallet",
    "reporting",
  ];

  for (const mname of planModules) {
    const m = await prisma.module.findUnique({ where: { name: mname } });
    if (!m) continue;
    await prisma.organizationAllowedModule.upsert({
      where: { organizationId_moduleId: { organizationId: org.id, moduleId: m.id } },
      update: {},
      create: { organizationId: org.id, moduleId: m.id },
    });
  }

  /* ---------- 6) Organization roles & permissions ---------- */
  const orgRoles = ["Owner", "Manager", "HR", "Employee"];
  const orgRoleIds: Record<string, number> = {};
  for (const r of orgRoles) {
    const role = await prisma.organizationRole.upsert({
      where: { organizationId_name: { organizationId: org.id, name: r } },
      update: {},
      create: { organizationId: org.id, name: r, description: `${r} role` },
    });
    orgRoleIds[r] = role.id;
  }

  // Map some module permissions to organization roles (example: Owner gets everything for allowed modules)
  const orgPerms = await prisma.permission.findMany({
    where: { moduleId: { in: (await prisma.organizationAllowedModule.findMany({ where: { organizationId: org.id } })).map(x => x.moduleId) } },
  });

  for (const perm of orgPerms) {
    await prisma.organizationRolePermission.upsert({
      where: { roleId_permissionId: { roleId: orgRoleIds["Owner"], permissionId: perm.id } },
      update: {},
      create: { roleId: orgRoleIds["Owner"], permissionId: perm.id },
    });
  }

  /* ---------- 7) Organization users (employees) ---------- */
  const ownerEmail = "owner@technova.com";

  const ownerUser = await prisma.organizationUser.upsert({
    where: { organizationId_email: { organizationId: org.id, email: ownerEmail } },
    update: {},
    create: {
      organizationId: org.id,
      systemUserId: superAdmin.id,
      username: "Org Owner",
      email: ownerEmail,
      joinDate: new Date(),
    },
  });

  // Assign Owner role to the owner user
  await prisma.organizationUserRole.upsert({
    where: { userId_roleId: { userId: ownerUser.id, roleId: orgRoleIds["Owner"] } },
    update: {},
    create: { userId: ownerUser.id, roleId: orgRoleIds["Owner"] },
  });

  /* ---------- 8) Departments and assign users ---------- */
  const departments = ["Engineering", "HR", "Sales"];
  const deptIds: Record<string, number> = {};
  for (const d of departments) {
    const dept = await prisma.organizationDepartment.upsert({
      where: { organizationId_name: { organizationId: org.id, name: d } },
      update: {},
      create: { organizationId: org.id, name: d },
    });
    deptIds[d] = dept.id;
  }

  // create a couple more org users (employees)
  const alice = await prisma.organizationUser.upsert({
    where: { organizationId_email: { organizationId: org.id, email: "alice@technova.com" } },
    update: {},
    create: {
      organizationId: org.id,
      username: "Alice",
      email: "alice@technova.com",
      joinDate: new Date(),
    },
  });

  const bob = await prisma.organizationUser.upsert({
    where: { organizationId_email: { organizationId: org.id, email: "bob@technova.com" } },
    update: {},
    create: {
      organizationId: org.id,
      username: "Bob",
      email: "bob@technova.com",
      joinDate: new Date(),
    },
  });

  // assign department memberships
  await prisma.organizationUserDepartment.upsert({
    where: { userId_departmentId: { userId: alice.id, departmentId: deptIds["Engineering"] } },
    update: {},
    create: { userId: alice.id, departmentId: deptIds["Engineering"] },
  });

  await prisma.organizationUserDepartment.upsert({
    where: { userId_departmentId: { userId: bob.id, departmentId: deptIds["Sales"] } },
    update: {},
    create: { userId: bob.id, departmentId: deptIds["Sales"] },
  });

  /* ---------- 9) Employee types and assign ---------- */
  const eTypes = ["Senior", "Mid", "Junior", "Intern"];
  const eTypeIds: Record<string, number> = {};
  for (const t of eTypes) {
    const et = await prisma.organizationEmployeeType.upsert({
      where: { organizationId_name: { organizationId: org.id, name: t } },
      update: {},
      create: { organizationId: org.id, name: t },
    });
    eTypeIds[t] = et.id;
  }

  // assign employee types (Alice Senior, Bob Junior)
  await prisma.organizationUserEmployeeType.upsert({
    where: { userId_employeeTypeId: { userId: alice.id, employeeTypeId: eTypeIds["Senior"] } },
    update: {},
    create: { userId: alice.id, employeeTypeId: eTypeIds["Senior"] },
  });

  await prisma.organizationUserEmployeeType.upsert({
    where: { userId_employeeTypeId: { userId: bob.id, employeeTypeId: eTypeIds["Junior"] } },
    update: {},
    create: { userId: bob.id, employeeTypeId: eTypeIds["Junior"] },
  });

  /* ---------- 10) OrganizationEmployee records (payroll link) ---------- */
  await prisma.organizationEmployee.upsert({
    where: { organizationId_userId: { organizationId: org.id, userId: alice.id } },
    update: {},
    create: { organizationId: org.id, userId: alice.id, jobTitle: "Engineer", hiredAt: new Date(), salary: 5000 },
  });
  await prisma.organizationEmployee.upsert({
    where: { organizationId_userId: { organizationId: org.id, userId: bob.id } },
    update: {},
    create: { organizationId: org.id, userId: bob.id, jobTitle: "Sales Rep", hiredAt: new Date(), salary: 3000 },
  });

  /* ---------- 11) Attendance sample ---------- */
  await prisma.attendance.createMany({
    data: [
      { userId: alice.id, organizationId: org.id, date: new Date(), checkInTime: "09:00", status: "PRESENT" },
      { userId: bob.id, organizationId: org.id, date: new Date(), checkInTime: "09:15", status: "PRESENT" },
    ],
    skipDuplicates: true,
  });

  /* ---------- 12) Projects ---------- */
  const proj = await prisma.project.upsert({
    where: { organizationId_title: { organizationId: org.id, title: "Website Revamp" } },
    update: {},
    create: {
      organizationId: org.id,
      title: "Website Revamp",
      description: "Revamp the public website",
      department: "Engineering",
      assignedToId: alice.id,
      authorId: ownerUser.id,
      deadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30),
    },
  });

  /* ---------- 13) Payslips (payroll) ---------- */
  await prisma.payslip.upsert({
    where: { userId_month_year: { userId: alice.id, month: "12", year: new Date().getFullYear() } },
    update: {},
    create: {
      userId: alice.id,
      organizationId: org.id,
      month: "12",
      year: new Date().getFullYear(),
      basicSalary: 5000,
      totalEarnings: 5200,
      totalDeductions: 200,
      netSalary: 5000,
      status: "PAID",
    },
  });

  /* ---------- 14) Wallets ---------- */
  await prisma.wallet.upsert({
    where: { organizationId_userId: { organizationId: org.id, userId: alice.id } },
    update: {},
    create: { organizationId: org.id, userId: alice.id, balance: 100.0, currency: "USD" },
  });

  await prisma.wallet.upsert({
    where: { organizationId_userId: { organizationId: org.id, userId: bob.id } },
    update: {},
    create: { organizationId: org.id, userId: bob.id, balance: 50.0, currency: "USD" },
  });

  console.log("🌱 Prisma TS seed complete!");
}

await seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});

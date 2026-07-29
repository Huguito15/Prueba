import { prisma } from "@/lib/db";

export async function getClientIdOrThrow(clientId: string | null | undefined) {
  if (!clientId) {
    throw new Error("El usuario actual no tiene un cliente asociado.");
  }
  return clientId;
}

export function getClientProjects(clientId: string) {
  return prisma.project.findMany({
    where: { clientId, archived: false },
    orderBy: { createdAt: "desc" },
    include: {
      phases: { orderBy: { order: "asc" } },
      milestones: { orderBy: { dueDate: "asc" } },
    },
  });
}

export async function getProjectForClient(projectId: string, clientId: string) {
  const project = await prisma.project.findFirst({
    where: { id: projectId, clientId },
    include: {
      phases: { orderBy: { order: "asc" } },
      milestones: { orderBy: { dueDate: "asc" } },
      documents: { orderBy: { createdAt: "desc" } },
      images: { orderBy: { createdAt: "desc" } },
      messages: { orderBy: { createdAt: "asc" }, include: { author: true } },
      approvals: { orderBy: { createdAt: "desc" } },
      invoices: { orderBy: { issuedAt: "desc" } },
      manager: true,
    },
  });
  return project;
}

export function getClientDocuments(clientId: string) {
  return prisma.projectDocument.findMany({
    where: { project: { clientId } },
    orderBy: { createdAt: "desc" },
    include: { project: true },
  });
}

export function getClientInvoices(clientId: string) {
  return prisma.invoice.findMany({
    where: { clientId },
    orderBy: { issuedAt: "desc" },
    include: { project: true },
  });
}

export function getClientMessages(clientId: string) {
  return prisma.projectMessage.findMany({
    where: { project: { clientId } },
    orderBy: { createdAt: "desc" },
    include: { project: true, author: true },
  });
}

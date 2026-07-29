import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { buildSimplePdf } from "./pdf-helper";

import { services } from "../src/modules/content/data/services";
import { portfolioProjects } from "../src/modules/content/data/portfolio";
import { articles } from "../src/modules/content/data/articles";
import { testimonials } from "../src/modules/content/data/testimonials";
import { faqs } from "../src/modules/content/data/faq";
import { team } from "../src/lib/business";

const prisma = new PrismaClient();

const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

function writeSampleDocument(fileName: string, title: string, lines: string[]) {
  mkdirSync(UPLOADS_DIR, { recursive: true });
  const buffer = buildSimplePdf(title, lines);
  writeFileSync(path.join(UPLOADS_DIR, fileName), buffer);
  return `/uploads/${fileName}`;
}

async function resetDatabase() {
  // Orden inverso a las dependencias para respetar las claves foráneas.
  await prisma.auditLog.deleteMany();
  await prisma.uploadedFile.deleteMany();
  await prisma.estimate.deleteMany();
  await prisma.contactSubmission.deleteMany();
  await prisma.newsletterSubscriber.deleteMany();
  await prisma.fAQ.deleteMany();
  await prisma.article.deleteMany();
  await prisma.articleCategory.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.teamMember.deleteMany();
  await prisma.service.deleteMany();
  await prisma.portfolioImage.deleteMany();
  await prisma.portfolioProject.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.appointment.deleteMany();
  await prisma.availabilitySlot.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.projectApproval.deleteMany();
  await prisma.projectMessage.deleteMany();
  await prisma.projectImage.deleteMany();
  await prisma.projectDocument.deleteMany();
  await prisma.projectUpdate.deleteMany();
  await prisma.projectMilestone.deleteMany();
  await prisma.projectPhase.deleteMany();
  await prisma.project.deleteMany();
  await prisma.leadNote.deleteMany();
  await prisma.leadActivity.deleteMany();
  await prisma.lead.deleteMany();
  await prisma.client.deleteMany();
  await prisma.passwordResetToken.deleteMany();
  await prisma.user.deleteMany();
  await prisma.siteSetting.deleteMany();
}

async function seedUsers() {
  const passwordAdmin = await bcrypt.hash("DemoAdmin2026!", 12);
  const passwordManager = await bcrypt.hash("DemoGestor2026!", 12);
  const passwordClient = await bcrypt.hash("DemoCliente2026!", 12);

  const admin = await prisma.user.create({
    data: {
      name: "Elena Vidal",
      email: "admin@aureahabitat.local",
      passwordHash: passwordAdmin,
      role: "ADMIN",
    },
  });

  const mateo = await prisma.user.create({
    data: {
      name: "Mateo Ruiz",
      email: "gestor@aureahabitat.local",
      passwordHash: passwordManager,
      role: "MANAGER",
    },
  });

  // Resto del equipo como usuarios internos sin acceso demo publicado
  // (no forman parte de las credenciales de demostración del README).
  const staffPasswordHash = await bcrypt.hash(bcryptRandom(), 12);
  const adrian = await prisma.user.create({
    data: { name: "Adrián Serra", email: "adrian.serra@aureahabitat.local", passwordHash: staffPasswordHash, role: "MANAGER" },
  });
  await prisma.user.create({
    data: { name: "Clara Morell", email: "clara.morell@aureahabitat.local", passwordHash: staffPasswordHash, role: "MANAGER" },
  });
  await prisma.user.create({
    data: { name: "Laia Ferrer", email: "laia.ferrer@aureahabitat.local", passwordHash: staffPasswordHash, role: "MANAGER" },
  });

  const clientUser = await prisma.user.create({
    data: {
      name: "Nuria Castell",
      email: "cliente@aureahabitat.local",
      passwordHash: passwordClient,
      role: "CLIENT",
    },
  });
  const client = await prisma.client.create({
    data: { userId: clientUser.id, phone: "+34 611 22 33 44", language: "es" },
  });

  // Clientes adicionales ficticios sin credenciales de demo publicadas.
  const otherClientsData = [
    { name: "Marc Oliveras", email: "marc.oliveras@ejemplo-cliente.local" },
    { name: "Family Whitmore", email: "whitmore.family@ejemplo-cliente.local" },
    { name: "Roser Vidal", email: "roser.vidal@ejemplo-cliente.local" },
  ];
  const otherClients = [];
  for (const c of otherClientsData) {
    const u = await prisma.user.create({
      data: { name: c.name, email: c.email, passwordHash: staffPasswordHash, role: "CLIENT" },
    });
    const cl = await prisma.client.create({ data: { userId: u.id, language: "es" } });
    otherClients.push(cl);
  }

  return { admin, mateo, adrian, client, otherClients };
}

function bcryptRandom() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

async function seedDemoProject(clientId: string, managerId: string) {
  const doc1 = writeSampleDocument(
    "informe-avance-reforma-atico-balmes.pdf",
    "Informe de avance",
    ["Proyecto: Reforma Ático Balmes", "Fase actual: Revestimientos", "Avance general: 62%"]
  );
  const doc2 = writeSampleDocument(
    "presupuesto-cerrado-reforma-atico-balmes.pdf",
    "Presupuesto cerrado por partidas",
    ["Proyecto: Reforma Ático Balmes", "Presupuesto aprobado: 248.000 €", "Cambios aprobados: 12.800 €"]
  );
  const doc3 = writeSampleDocument(
    "licencia-obra-reforma-atico-balmes.pdf",
    "Licencia de obra",
    ["Proyecto: Reforma Ático Balmes", "Documento acreditativo de licencia concedida"]
  );

  const project = await prisma.project.create({
    data: {
      name: "Reforma Ático Balmes",
      slug: "reforma-atico-balmes",
      clientId,
      managerId,
      status: "IN_PROGRESS",
      progressPercent: 62,
      location: "Eixample, Barcelona",
      serviceType: "Reforma integral",
      startDate: new Date("2026-03-03"),
      targetEndDate: new Date("2026-10-30"),
      approvedBudget: 248000,
      approvedChanges: 12800,
      nextMilestoneNote: "Instalación de carpintería",
      phases: {
        create: [
          { name: "Concepto", order: 0, status: "COMPLETED" },
          { name: "Proyecto técnico", order: 1, status: "COMPLETED" },
          { name: "Licencias", order: 2, status: "COMPLETED" },
          { name: "Demoliciones", order: 3, status: "COMPLETED" },
          { name: "Instalaciones", order: 4, status: "COMPLETED" },
          { name: "Revestimientos", order: 5, status: "IN_PROGRESS" },
          { name: "Carpintería", order: 6, status: "PENDING" },
          { name: "Iluminación", order: 7, status: "PENDING" },
          { name: "Mobiliario", order: 8, status: "PENDING" },
          { name: "Entrega", order: 9, status: "PENDING" },
        ],
      },
      milestones: {
        create: [
          { title: "Instalación de carpintería", dueDate: new Date("2026-08-15"), completed: false },
          { title: "Instalación de iluminación", dueDate: new Date("2026-09-05"), completed: false },
          { title: "Entrega de mobiliario", dueDate: new Date("2026-09-25"), completed: false },
          { title: "Entrega final de llaves", dueDate: new Date("2026-10-30"), completed: false },
        ],
      },
      documents: {
        create: [
          { name: "Informe de avance — julio", category: "Informe", fileUrl: doc1, fileSize: 2048, mimeType: "application/pdf" },
          { name: "Presupuesto cerrado por partidas", category: "Presupuesto", fileUrl: doc2, fileSize: 2048, mimeType: "application/pdf" },
          { name: "Licencia de obra", category: "Licencia", fileUrl: doc3, fileSize: 2048, mimeType: "application/pdf" },
        ],
      },
      images: {
        create: [
          {
            url: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=1200&auto=format&fit=crop",
            caption: "Estado de los revestimientos en el salón principal",
            phase: "Revestimientos",
          },
          {
            url: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1200&auto=format&fit=crop",
            caption: "Instalaciones ya cerradas antes del alicatado",
            phase: "Instalaciones",
          },
          {
            url: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=1200&auto=format&fit=crop",
            caption: "Vista general de la obra en curso",
            phase: "Revestimientos",
          },
        ],
      },
      approvals: {
        create: [
          {
            title: "Cambio de encimera de cocina a piedra sinterizada",
            description:
              "El cliente solicitó sustituir la encimera de cuarzo prevista inicialmente por piedra sinterizada de mayor resistencia. Supone un incremento de 3.200 € sobre el presupuesto aprobado.",
            amount: 3200,
            status: "APPROVED",
            resolvedAt: new Date("2026-06-10"),
          },
          {
            title: "Refuerzo de aislamiento acústico en dormitorio principal",
            description:
              "Durante la fase de instalaciones se detectó una transmisión acústica mayor de la prevista desde el patio de luces. Se propone reforzar el aislamiento del dormitorio principal.",
            amount: 1850,
            status: "PENDING",
          },
        ],
      },
      invoices: {
        create: [
          {
            number: "FACT-2026-0031",
            clientId,
            concept: "Primer pago — inicio de obra",
            amount: 74400,
            status: "PAID",
            issuedAt: new Date("2026-03-05"),
            dueAt: new Date("2026-03-20"),
            paidAt: new Date("2026-03-18"),
          },
          {
            number: "FACT-2026-0052",
            clientId,
            concept: "Segundo pago — fin de instalaciones",
            amount: 74400,
            status: "PAID",
            issuedAt: new Date("2026-06-01"),
            dueAt: new Date("2026-06-15"),
            paidAt: new Date("2026-06-14"),
          },
          {
            number: "FACT-2026-0074",
            clientId,
            concept: "Tercer pago — inicio de revestimientos",
            amount: 62000,
            status: "PENDING",
            issuedAt: new Date("2026-07-20"),
            dueAt: new Date("2026-08-10"),
          },
        ],
      },
    },
  });

  await prisma.projectMessage.createMany({
    data: [
      {
        projectId: project.id,
        authorId: managerId,
        body: "Hola Nuria, adjuntamos el informe de avance de julio. Esta semana empezamos con el alicatado del baño principal.",
        createdAt: new Date("2026-07-01T09:00:00"),
      },
    ],
  });
  // El mensaje del cliente se crea aparte para poder referenciar su propio userId.
}

async function seedContent() {
  await prisma.service.createMany({
    data: services.map((s, i) => ({
      slug: s.slug,
      name: s.name,
      shortDesc: s.shortDesc,
      description: s.description,
      heroImage: s.heroImage,
      order: i,
      featureList: JSON.stringify(s.features),
      fromPrice: s.fromPrice,
    })),
  });

  for (let i = 0; i < portfolioProjects.length; i += 1) {
    const p = portfolioProjects[i];
    await prisma.portfolioProject.create({
      data: {
        slug: p.slug,
        name: p.name,
        location: p.location,
        propertyType: p.propertyType,
        serviceSlug: p.serviceSlug,
        surface: p.surface,
        durationMonths: p.durationMonths,
        order: i,
        featured: p.featured,
        summary: p.summary,
        challenge: p.challenge,
        concept: p.concept,
        intervention: p.intervention,
        materials: p.materials,
        layout: p.layout,
        lighting: p.lighting,
        sustainability: p.sustainability,
        resultStat: p.resultStat,
        heroImage: p.heroImage,
        images: {
          create: p.images.map((img: { url: string; alt: string }, order: number) => ({
            url: img.url,
            alt: img.alt,
            order,
          })),
        },
      },
    });
  }

  await prisma.teamMember.createMany({
    data: team.map((m, i) => ({ name: m.name, role: m.role, bio: m.bio, photo: m.photo, order: i })),
  });

  await prisma.testimonial.createMany({
    data: testimonials.map((t, i) => ({
      authorName: t.authorName,
      location: t.location,
      quote: t.quote,
      projectRef: t.projectRef,
      rating: t.rating,
      order: i,
    })),
  });

  await prisma.fAQ.createMany({
    data: faqs.map((f, i) => ({ question: f.question, answer: f.answer, category: f.category, order: i })),
  });

  const categoryNames = Array.from(new Set(articles.map((a) => a.categorySlug)));
  const categoryMap = new Map<string, string>();
  for (const slug of categoryNames) {
    const name = articles.find((a) => a.categorySlug === slug)!.categoryName;
    const category = await prisma.articleCategory.create({ data: { slug, name } });
    categoryMap.set(slug, category.id);
  }

  for (const a of articles) {
    await prisma.article.create({
      data: {
        slug: a.slug,
        title: a.title,
        excerpt: a.excerpt,
        content: a.sections.map((s) => `## ${s.heading}\n\n${s.body.join("\n\n")}`).join("\n\n"),
        author: a.author,
        categoryId: categoryMap.get(a.categorySlug),
        coverImage: a.coverImage,
        readingTime: a.readingTime,
        status: "PUBLISHED",
        publishedAt: new Date(a.publishedAt),
        metaTitle: a.title,
        metaDescription: a.metaDescription,
      },
    });
  }
}

async function seedLeads(assigneeId: string) {
  const leadsData: Array<{
    reference: string;
    status: string;
    projectType: string;
    city: string;
    budgetRange: string;
    firstName: string;
    lastName: string;
    email: string;
    daysAgo: number;
  }> = [
    { reference: "LEAD-DEMO-001", status: "NUEVO", projectType: "reforma-integral", city: "Barcelona", budgetRange: "100000-200000", firstName: "Pol", lastName: "Ribas", email: "pol.ribas@ejemplo-lead.local", daysAgo: 1 },
    { reference: "LEAD-DEMO-002", status: "CONTACTADO", projectType: "interiorismo", city: "Madrid", budgetRange: "50000-100000", firstName: "Marta", lastName: "Solé", email: "marta.sole@ejemplo-lead.local", daysAgo: 4 },
    { reference: "LEAD-DEMO-003", status: "CUALIFICADO", projectType: "arquitectura", city: "Sitges", budgetRange: "200000-400000", firstName: "David", lastName: "Nieto", email: "david.nieto@ejemplo-lead.local", daysAgo: 9 },
    { reference: "LEAD-DEMO-004", status: "REUNION_PROGRAMADA", projectType: "llave-en-mano", city: "Ibiza", budgetRange: "mas-400000", firstName: "Sophie", lastName: "Laurent", email: "sophie.laurent@ejemplo-lead.local", daysAgo: 14 },
    { reference: "LEAD-DEMO-005", status: "PROPUESTA_ENVIADA", projectType: "inversion", city: "Palma de Mallorca", budgetRange: "200000-400000", firstName: "Fondo", lastName: "Inversor", email: "contacto@ejemplo-inversor.local", daysAgo: 20 },
    { reference: "LEAD-DEMO-006", status: "GANADO", projectType: "reforma-integral", city: "Barcelona", budgetRange: "200000-400000", firstName: "Nuria", lastName: "Castell", email: "cliente@aureahabitat.local", daysAgo: 150 },
    { reference: "LEAD-DEMO-007", status: "PERDIDO", projectType: "interiorismo", city: "Marbella", budgetRange: "menos-50000", firstName: "Iker", lastName: "Aguirre", email: "iker.aguirre@ejemplo-lead.local", daysAgo: 45 },
    { reference: "LEAD-DEMO-008", status: "ARCHIVADO", projectType: "hotel-negocio", city: "Cadaqués", budgetRange: "no-lo-se", firstName: "Georgina", lastName: "Puig", email: "georgina.puig@ejemplo-lead.local", daysAgo: 80 },
  ];

  for (const l of leadsData) {
    const createdAt = new Date(Date.now() - l.daysAgo * 24 * 60 * 60 * 1000);
    await prisma.lead.create({
      data: {
        reference: l.reference,
        status: l.status,
        projectType: l.projectType,
        propertyStage: "tengo-propiedad",
        country: "España",
        province: l.city,
        city: l.city,
        postalCode: "08000",
        propertyType: "piso",
        currentCondition: "necesita-actualizacion",
        mainUse: "residencia-habitual",
        budgetRange: l.budgetRange,
        timeline: "3-6-meses",
        needsDescription:
          "Solicitud de demostración generada por el script de seed para mostrar el flujo de gestión comercial en distintos estados.",
        firstName: l.firstName,
        lastName: l.lastName,
        email: l.email,
        phone: "+34 600 00 00 00",
        preferredLanguage: "es",
        preferredContact: "email",
        source: "buscador",
        privacyAccepted: true,
        assigneeId: ["CONTACTADO", "CUALIFICADO", "REUNION_PROGRAMADA", "PROPUESTA_ENVIADA"].includes(l.status)
          ? assigneeId
          : null,
        createdAt,
        activities: {
          create: { type: "CREATED", detail: "Lead de demostración creado por el seed.", createdAt },
        },
      },
    });
  }
}

async function seedAppointments() {
  const inThreeDays = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);
  const inTenDays = new Date(Date.now() + 10 * 24 * 60 * 60 * 1000);

  await prisma.appointment.create({
    data: {
      reference: "CITA-DEMO-001",
      consultType: "online",
      date: inThreeDays,
      time: "10:00",
      firstName: "Marta",
      lastName: "Solé",
      email: "marta.sole@ejemplo-lead.local",
      phone: "+34 600 00 00 01",
      status: "CONFIRMED",
      price: 290,
      manageToken: "demo-token-0001",
      payment: { create: { amount: 290, status: "DEMO", provider: "demo" } },
    },
  });

  await prisma.appointment.create({
    data: {
      reference: "CITA-DEMO-002",
      consultType: "presencial-barcelona",
      date: inTenDays,
      time: "11:30",
      firstName: "David",
      lastName: "Nieto",
      email: "david.nieto@ejemplo-lead.local",
      phone: "+34 600 00 00 02",
      status: "CONFIRMED",
      price: 290,
      manageToken: "demo-token-0002",
      payment: { create: { amount: 290, status: "DEMO", provider: "demo" } },
    },
  });

  await prisma.availabilitySlot.createMany({
    data: [
      { date: inThreeDays, time: "10:00", consultType: "online", isBooked: true },
      { date: inTenDays, time: "11:30", consultType: "presencial-barcelona", isBooked: true },
    ],
  });
}

async function seedMisc() {
  await prisma.newsletterSubscriber.createMany({
    data: [
      { email: "suscriptor1@ejemplo-newsletter.local", language: "es" },
      { email: "suscriptor2@ejemplo-newsletter.local", language: "en" },
    ],
  });

  await prisma.contactSubmission.createMany({
    data: [
      {
        name: "Helena Roig",
        email: "helena.roig@ejemplo-contacto.local",
        subject: "Consulta sobre proyecto en Maresme",
        message: "Nos gustaría más información sobre reformas en segundas residencias en el Maresme.",
      },
    ],
  });

  await prisma.siteSetting.createMany({
    data: [
      { key: "maintenance_banner", value: "" },
      { key: "consultation_price_eur", value: "290" },
    ],
  });
}

async function main() {
  console.log("Vaciando base de datos…");
  await resetDatabase();

  console.log("Creando usuarios y clientes…");
  const { mateo, client } = await seedUsers();

  console.log("Creando proyecto de demostración (Reforma Ático Balmes)…");
  await seedDemoProject(client.id, mateo.id);

  const clientMessage = await prisma.project.findUnique({ where: { slug: "reforma-atico-balmes" } });
  if (clientMessage) {
    await prisma.projectMessage.create({
      data: {
        projectId: clientMessage.id,
        authorId: client.userId,
        body: "Gracias por el informe. ¿El retraso en el alicatado afecta a la fecha de entrega prevista?",
        createdAt: new Date("2026-07-01T18:30:00"),
      },
    });
  }

  console.log("Creando contenido (servicios, portfolio, equipo, testimonios, FAQ, journal)…");
  await seedContent();

  console.log("Creando leads de demostración…");
  await seedLeads(mateo.id);

  console.log("Creando citas de demostración…");
  await seedAppointments();

  console.log("Creando datos adicionales (newsletter, contacto, configuración)…");
  await seedMisc();

  console.log("Seed completado.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

function normalizeList(value) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof value === "string") {
    return value
      .split(/\n|,/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function normalizeStats(value) {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => ({
      value: String(item?.value || "").trim(),
      label: String(item?.label || "").trim(),
    }))
    .filter((item) => item.value || item.label);
}

function normalizeSkills(value) {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => ({
      category: String(item?.category || "").trim(),
      items: normalizeList(item?.items),
    }))
    .filter((item) => item.category || item.items.length);
}

function aboutPayload(body = {}) {
  return {
    eyebrow: body.eyebrow ?? "About Me",
    headingPrefix: body.headingPrefix ?? "",
    headingAccent: body.headingAccent ?? "",
    bio: body.bio ?? "",
    stats: normalizeStats(body.stats),
    skills: normalizeSkills(body.skills),
  };
}

function experiencePayload(body = {}) {
  return {
    title: body.title,
    company: body.company ?? "",
    period: body.period ?? "",
    summary: body.summary ?? "",
    sortOrder: Number.isFinite(Number(body.sortOrder))
      ? Number(body.sortOrder)
      : 0,
  };
}

function contactPayload(body = {}) {
  return {
    eyebrow: body.eyebrow ?? "Get In Touch",
    headingLine1: body.headingLine1 ?? "",
    headingLine2: body.headingLine2 ?? "",
    headingAccent: body.headingAccent ?? "",
    blurb: body.blurb ?? "",
    email: body.email ?? "",
    phone: body.phone ?? "",
    linkedinUrl: body.linkedinUrl ?? "",
    githubUrl: body.githubUrl ?? "",
    location: body.location ?? "",
    copyrightName: body.copyrightName ?? "",
    resumeUrl: body.resumeUrl ?? "",
  };
}

function sectionPayload(body = {}) {
  return {
    eyebrow: body.eyebrow ?? "",
    heading: body.heading ?? "",
    headingAccent: body.headingAccent ?? "",
    description: body.description ?? "",
  };
}

function achievementPayload(body = {}, existing = {}) {
  return {
    title: body.title,
    description: body.description ?? "",
    label: body.label ?? "",
    image: body.image ?? existing.image ?? "",
    accent: body.accent ?? existing.accent ?? "from-[#8b5cf6]/20 to-[#22d3ee]/10",
    border: body.border ?? existing.border ?? "hover:border-[#8b5cf6]/40",
    glow: body.glow ?? existing.glow ?? "group-hover:bg-[#8b5cf6]/15",
    sortOrder: Number.isFinite(Number(body.sortOrder))
      ? Number(body.sortOrder)
      : existing.sortOrder ?? 0,
  };
}

module.exports = {
  aboutPayload,
  experiencePayload,
  contactPayload,
  sectionPayload,
  achievementPayload,
};

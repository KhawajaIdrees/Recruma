"use client";

import {
  User,
  Briefcase,
  GraduationCap,
  FolderKanban,
  UserCheck,
} from "lucide-react";
import { PersonalInfo, Experience, Project, Education, Skill, Language, Reference, ProfilePicture } from "./types";
import { templates } from "@/lib/templateData";

interface ResumePreviewProps {
  personalInfo: PersonalInfo;
  experiences: Experience[];
  projects?: Project[];
  educations: Education[];
  skills: Skill[];
  languages?: Language[];
  references?: Reference[];
  summary: string;
  template: number;
  profile?: ProfilePicture | null;
  showExperience?: boolean;
  showProjects?: boolean;
}


function getJobTitle(experiences: Experience[]): string {
  const current = experiences.find((e) => e.current && e.position);
  if (current?.position) return current.position;
  return experiences.find((e) => e.position)?.position || "";
}

function formatDateRange(start: string, end: string, current?: boolean): string {
  const endStr = current ? "Present" : end;
  if (!start && !endStr) return "";
  if (start && endStr) return `${start} - ${endStr}`;
  return start || endStr;
}

function parseBullets(text: string): string[] {
  if (!text) return [];
  return text
    .split("\n")
    .map((line) => line.replace(/^[-•*]\s*/, "").trim())
    .filter(Boolean);
}

function DescriptionList({
  description,
  className = "text-sm text-slate-600",
}: {
  description: string;
  className?: string;
}) {
  const bullets = parseBullets(description);
  if (bullets.length <= 1) {
    return <p className={`${className} leading-relaxed whitespace-pre-line break-words min-w-0`}>{description}</p>;
  }

  return (
    <div className={`${className} mt-1`} style={{ marginTop: "0.35rem" }}>
      {bullets.map((item, i) => (
        <div
          key={i}
          className="flex items-start gap-2"
          style={{ alignItems: "flex-start", gap: "0.5rem", marginBottom: "0.35rem" }}
        >
          <span
            className="leading-none"
            style={{ color: "var(--accent, #0f172a)", flexShrink: 0, marginTop: "0.2rem" }}
          >
            •
          </span>
          <span className="leading-relaxed break-words flex-1 min-w-0" style={{ display: "block" }}>
            {item}
          </span>
        </div>
      ))}
    </div>
  );
}

function ContactRow({
  personalInfo,
  iconColor = "text-slate-700",
  textClass = "text-xs text-slate-700",
  variant = "default",
}: {
  personalInfo: PersonalInfo;
  iconColor?: string;
  textClass?: string;
  variant?: "default" | "light";
}) {
  const resolvedIconColor = variant === "light" ? "text-white" : iconColor;
  const resolvedTextClass = variant === "light" ? "text-xs text-white" : textClass;
  const iconClass = `block shrink-0 ${resolvedIconColor}`;

  const items = [
    {
      key: "phone",
      value: personalInfo.phone,
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={iconClass}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      ),
    },
    {
      key: "email",
      value: personalInfo.email,
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={iconClass}>
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      ),
    },
    {
      key: "address",
      value: personalInfo.address,
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={iconClass}>
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
    },
    {
      key: "website",
      value: personalInfo.website,
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={iconClass}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
          <path d="M2 12h20" />
        </svg>
      ),
    },
    {
      key: "linkedin",
      value: personalInfo.linkedin,
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={iconClass}>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
    {
      key: "github",
      value: personalInfo.github,
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={iconClass}>
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      ),
    },
  ].filter((item) => item.value);

  if (!items.length) return null;

  return (
    <div className="space-y-2.5">
      {items.map(({ key, icon, value }) => (
        <div key={key} className="flex items-start gap-2.5 leading-snug">
          <span
            className="contact-icon-wrap flex items-center justify-center w-4 h-4 mt-[4px] shrink-0 overflow-visible"
            style={variant === "light" ? { color: "#ffffff" } : undefined}
          >
            {icon}
          </span>
          <span
            className={`${resolvedTextClass} break-all flex-1 min-w-0 leading-snug`}
            style={variant === "light" ? { color: "#ffffff" } : undefined}
          >
            {value}
          </span>
        </div>
      ))}
    </div>
  );
}

function SidebarSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="text-xs font-bold uppercase tracking-wide text-slate-800">{title}</h3>
      <div className="w-full border-b border-slate-400 mt-1.5 mb-3" />
      {children}
    </div>
  );
}

function SidebarEducation({
  educations,
  light = false,
}: {
  educations: Education[];
  light?: boolean;
}) {
  const textTitle = light ? "text-white" : "text-slate-800";
  const textSub = light ? "text-white/80" : "text-slate-600";
  return (
    <div className="space-y-3">
      {educations.map((edu) => (
        <div key={edu.id}>
          {formatDateRange(edu.startDate, edu.endDate) && (
            <p className={`text-xs font-bold ${textTitle}`}>
              {formatDateRange(edu.startDate, edu.endDate)}
            </p>
          )}
          <p className={`text-xs font-bold uppercase ${textTitle} mt-0.5`}>
            {edu.school}
          </p>
          {(edu.degree || edu.field) && (
            <p className={`text-xs ${textSub} mt-0.5`}>
              {edu.degree}
              {edu.field && ` in ${edu.field}`}
            </p>
          )}
          {edu.gpa && <p className={`text-xs ${textSub} mt-0.5`}>GPA: {edu.gpa}</p>}
        </div>
      ))}
    </div>
  );
}

function SkillBulletList({
  skills,
  className = "text-xs text-slate-700",
  columns = 1,
  bulletColor = "text-slate-700",
}: {
  skills: Skill[];
  className?: string;
  columns?: 1 | 2 | 3 | 4;
  bulletColor?: string;
}) {
  const sanitizeName = (n: string) => {
    if (!n) return "";
    let name = n.replace(/\r/g, "");
    // Collapse newlines and extra spaces
    name = name.replace(/\s+/g, " ").trim();
    // Fix patterns like "8 + 8+" or "8\n+\n8+" -> (8+)
    name = name.replace(/(\b\d+\b)\s*[+]+(\s*\1\+)?/g, "($1+)");
    // Replace stray standalone "+" lines
    name = name.replace(/^\++$/g, "");
    return name;
  };

  const normalized: { id: string; name: string }[] = [];
  const seen = new Set<string>();
  skills.forEach((s) => {
    const raw = s?.name || "";
    const name = sanitizeName(raw);
    const key = name.toLowerCase();
    if (name && !seen.has(key)) {
      seen.add(key);
      normalized.push({ id: s.id, name });
    }
  });

  const filtered = normalized;
  if (!filtered.length) return null;

  const resolvedBulletClass = bulletColor.startsWith("bg-")
    ? bulletColor.replace("bg-", "text-")
    : bulletColor;

  if (columns === 3) {
    return (
      <div className="w-full flex flex-wrap gap-x-2 gap-y-2">
        {filtered.map((s) => (
          <div key={s.id} className="w-[31%] flex items-baseline shrink-0 min-w-0">
            <span className={`text-[8px] ${resolvedBulletClass} leading-none shrink-0 mr-1.5 select-none`}>
              ●
            </span>
            <span className={`${className} leading-snug break-words flex-1 min-w-0`}>
              {s.name}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (columns === 2) {
    return (
      <div className="w-full flex flex-wrap justify-between">
        {filtered.map((s) => (
          <div key={s.id} className="w-[48%] mb-2 flex items-baseline shrink-0 min-w-0">
            <span className={`text-[8px] ${resolvedBulletClass} leading-none shrink-0 mr-1.5 select-none`}>
              ●
            </span>
            <span className={`${className} leading-snug break-words flex-1 min-w-0`}>
              {s.name}
            </span>
          </div>
        ))}
      </div>
    );
  }

    return (
    <div className="w-full space-y-2">
      {filtered.map((s) => (
        <div key={s.id} className="flex items-baseline shrink-0 min-w-0">
          <span className={`text-[8px] ${resolvedBulletClass} leading-none shrink-0 mr-2 select-none`}>
            ●
          </span>
          <span className={`${className} leading-snug break-words flex-1 min-w-0`}>
            {s.name}
          </span>
        </div>
      ))}
    </div>
  );
}

function Avatar({
  url,
  size = 96,
  ringColor = "#ffffff",
  className = "",
}: {
  url: string;
  size?: number;
  ringColor?: string;
  className?: string;
}) {
  return (
    <div
      className={`shrink-0 rounded-full overflow-hidden ${className}`}
      style={{
        width: size,
        height: size,
        border: `4px solid ${ringColor}`,
        boxShadow: "none",
      }}
    >
      <img
        src={url}
        alt="Profile"
        className="resume-profile-img w-full h-full object-cover object-center block"
      />
    </div>
  );
}

function SectionTitle({
  children,
  light = false,
  className = "",
}: {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <h2
      className={`text-sm font-bold uppercase tracking-wide pb-1.5 mb-3 border-b ${
        light ? "border-white/40 text-white" : "border-slate-300"
      } ${className}`}
      style={light ? undefined : { color: "var(--accent)", borderColor: "var(--accent-light, #cbd5e1)" }}
    >
      {children}
    </h2>
  );
}

function TimelineSection({
  icon,
  title,
  titleNode,
  children,
  className = "mb-7",
}: {
  icon: React.ReactNode;
  title?: string;
  titleNode?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex gap-3 items-start ${className}`}
      style={{ breakInside: "avoid", pageBreakInside: "avoid" }}
    >
      <div className="shrink-0 pt-0.5" style={{ width: "1.5rem", minWidth: "1.5rem" }}>
        <div
          className="timeline-icon rounded-full flex items-center justify-center text-white"
          style={{
            background: "var(--accent)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            width: "1.5rem",
            height: "1.5rem",
            minWidth: "1.5rem",
          }}
        >
          {icon}
        </div>
      </div>
      <div className="flex-1 min-w-0">
        {titleNode ?? (title ? <SectionTitle>{title}</SectionTitle> : null)}
        {children}
      </div>
    </div>
  );
}

import { memo } from "react";

function ResumePreview({
  personalInfo,
  experiences,
  projects = [],
  educations,
  skills,
  languages = [],
  references = [],
  summary,
  template,
  profile,
  showExperience = true,
  showProjects = true,
}: ResumePreviewProps) {
  const templateData = templates.find((t) => t.id === Number(template)) || templates[0];
  const showProfile = templateData.hasProfile && profile;
  const jobTitle = getJobTitle(experiences);
  const activeExperiences = showExperience
    ? experiences.filter((e) => e && (e.position || e.company))
    : [];
  const activeProjects = showProjects
    ? projects.filter((p) => p && (p.name || p.description) && ((p.name && p.name.trim() !== "") || (p.description && p.description.trim() !== "")))
    : [];
  const activeEducations = educations.filter((e) => e && (e.school || e.degree));
  const activeSkills = skills.filter((s) => s && s.name && s.name.trim() !== "");
  const activeLanguages = languages.filter((l) => l && l.name && l.name.trim() !== "");
  const activeReferences = references.filter((r) => r && r.name && r.name.trim() !== "");
  const fullBleed = [1, 2, 3, 5, 7, 8, 9].includes(templateData.id);


  const RenderTemplate = ({ isForPrint = false }: { isForPrint?: boolean }) => {
    switch (templateData.id) {
      // Template 1 — Navy header, gray sidebar, timeline (Richard Sanchez style)
      case 1:
        return (
          <div className="template-layout-1 min-h-[1056px] h-auto flex flex-col bg-white overflow-hidden">
            <div
              className="flex items-center gap-5 text-white text-left py-6 px-7 shrink-0 min-w-0"
              style={{ background: "var(--accent)", color: "#ffffff" }}
            >
              {showProfile && <Avatar url={profile!.url} size={84} ringColor="#ffffff" />}
              <div className={showProfile ? "min-w-0 flex-1" : "text-center w-full min-w-0"}>
                {personalInfo.fullName && (
                  <h1
                    className="text-xl font-bold uppercase tracking-widest leading-tight text-white break-words"
                    style={{ color: "#ffffff" }}
                  >
                    {personalInfo.fullName}
                  </h1>
                )}               
                {jobTitle && (
                  <p
                    className="text-xs uppercase tracking-[0.2em] mt-1.5 text-white opacity-90 break-words"
                    style={{ color: "#ffffff" }}
                  >
                    {jobTitle}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-[34%_1fr] flex-1 min-w-0">
              <aside className="bg-slate-100 px-6 py-7 space-y-6 min-h-full min-w-0 break-words">
                <SidebarSection title="Contact">
                  <ContactRow personalInfo={personalInfo} />
                </SidebarSection>
                {activeSkills.length > 0 && (
                  <SidebarSection title="Skills">
                    <SkillBulletList skills={skills} columns={1} />
                  </SidebarSection>
                )}
                {activeLanguages.length > 0 && (
                  <SidebarSection title="Languages">
                    <div className="space-y-1.5 text-xs text-slate-700">
                      {activeLanguages.map((lang) => (
                        <div key={lang.id} className="flex justify-between items-baseline gap-2 min-w-0">
                          <span className="font-medium min-w-0 break-words flex-1">{lang.name}</span>
                          {lang.proficiency && (
                            <span className="text-slate-500 text-[11px] shrink-0">{lang.proficiency}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </SidebarSection>
                )}
                {activeReferences.length > 0 && (
                  <SidebarSection title="References">
                    <div className="space-y-2.5 text-xs text-slate-700">
                      {activeReferences.map((ref) => (
                        <div key={ref.id} className="min-w-0 break-words">
                          <p className="font-bold text-slate-900 leading-snug break-words">{ref.name}</p>
                          {ref.relationship && (
                            <p className="text-slate-700 leading-snug mt-0.5 break-words">{ref.relationship}</p>
                          )}
                          {ref.company && <p className="text-slate-500 leading-snug break-words">{ref.company}</p>}
                          {(ref.email || ref.phone) && (
                            <p className="text-slate-500 leading-snug mt-0.5 break-all">{ref.email || ref.phone}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </SidebarSection>
                )}
              </aside>

              <main className="px-7 py-7 border-l border-slate-200 min-h-full min-w-0 overflow-hidden">
                {summary && (
                  <TimelineSection icon={<User className="w-3.5 h-3.5" />} title="Profile">
                    <p className="text-xs text-slate-600 leading-relaxed break-words">{summary}</p>
                  </TimelineSection>
                )}

                {activeExperiences.length > 0 && (
                  <TimelineSection icon={<Briefcase className="w-3.5 h-3.5" />} title="Work Experience">
                    <div className="space-y-5 border-l border-slate-300 ml-3 pl-5 min-w-0">
                      {activeExperiences.map((exp) => (
                        <div key={exp.id} className="relative min-w-0">
                          <div className={`absolute -left-[23px] ${isForPrint ? "top-[13px]" : "top-[0.35em]"} w-2 h-2 rounded-full border-2 border-slate-400 bg-white`} />
                          <div className="flex justify-between items-baseline gap-3 min-w-0">
                            <span className="text-sm font-bold text-slate-900 min-w-0 break-words flex-1">{exp.company}</span>
                            <span className="text-xs text-slate-500 whitespace-nowrap uppercase shrink-0">
                              {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                            </span>
                          </div>
                          {exp.position && <p className="text-xs text-slate-700 mt-0.5 break-words">{exp.position}</p>}
                          {exp.description && (
                            <DescriptionList description={exp.description} className="text-xs text-slate-600 break-words" />
                          )}
                        </div>
                      ))}
                    </div>
                  </TimelineSection>
                )}

                {activeProjects.length > 0 && (
                  <TimelineSection icon={<FolderKanban className="w-3.5 h-3.5" />} title="Projects">
                    <div className="space-y-5 border-l border-slate-300 ml-3 pl-5 min-w-0">
                      {activeProjects.map((proj) => (
                        <div key={proj.id} className="relative min-w-0">
                          <div className={`absolute -left-[23px] ${isForPrint ? "top-[13px]" : "top-[0.35em]"} w-2 h-2 rounded-full border-2 border-slate-400 bg-white`} />
                          <div className="flex justify-between items-baseline gap-3 min-w-0">
                            <span className="text-sm font-bold text-slate-900 min-w-0 break-words flex-1">
                              {proj.name}
                              {proj.link && <span className="text-xs font-normal text-slate-500 ml-2">({proj.link})</span>}
                            </span>
                            {formatDateRange(proj.startDate || "", proj.endDate || "") && (
                              <span className="text-xs text-slate-500 whitespace-nowrap uppercase shrink-0">
                                {formatDateRange(proj.startDate || "", proj.endDate || "")}
                              </span>
                            )}
                          </div>
                          {proj.technologies && (
                            <p className="text-xs text-slate-600 font-medium mt-0.5 break-words">
                              Technologies: {proj.technologies}
                            </p>
                          )}
                          {proj.description && (
                            <DescriptionList description={proj.description} className="text-xs text-slate-600 break-words" />
                          )}
                        </div>
                      ))}
                    </div>
                  </TimelineSection>
                )}


                {activeEducations.length > 0 && (
                  <TimelineSection
                    icon={<GraduationCap className="w-3.5 h-3.5" />}
                    title="Education"
                    className="mb-0"
                  >
                    <div className="space-y-4 min-w-0">
                      {activeEducations.map((edu) => (
                        <div key={edu.id} className="min-w-0">
                          <div className="flex justify-between items-baseline gap-3 min-w-0">
                            <span className="text-sm font-bold text-slate-900 min-w-0 break-words flex-1">{edu.degree}</span>
                            <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">
                              {formatDateRange(edu.startDate, edu.endDate)}
                            </span>
                          </div>
                          <p className="text-xs text-slate-700 mt-0.5 break-words">
                            {edu.school}
                            {edu.field && ` | ${edu.field}`}
                          </p>
                          {edu.gpa && <p className="text-xs text-slate-500 mt-0.5 break-words">GPA: {edu.gpa}</p>}
                        </div>
                      ))}
                    </div>
                  </TimelineSection>
                )}
              </main>
            </div>
          </div>
        );

      // Template 2 — Slate blue bar header, photo overlap (Lorna Alvarado style)
      case 2:
        return (
          <div className="template-layout-2 min-h-[1056px] h-auto flex flex-col bg-white overflow-hidden">
            <div
              className="flex items-center gap-5 px-6 py-5 min-h-[104px] shrink-0 min-w-0"
              style={{ background: "var(--accent)" }}
            >
              {showProfile && <Avatar url={profile!.url} size={84} ringColor="#ffffff" />}
              <div className="flex-1 min-w-0">
                {personalInfo.fullName && (
                  <h1 className="text-2xl font-bold uppercase tracking-wide text-white leading-tight break-words">
                    {personalInfo.fullName}
                  </h1>
                )}
              </div>
              {jobTitle && (
                <p className="text-white text-sm uppercase tracking-[0.2em] font-medium shrink-0 text-right min-w-0 max-w-[40%] break-words">
                  {jobTitle}
                </p>
              )}
            </div>

            <div className="grid grid-cols-[34%_1fr] flex-1 min-w-0">
              <aside className="bg-slate-100 px-6 py-7 space-y-6 min-h-full min-w-0 break-words">
                <SidebarSection title="Contact">
                  <ContactRow personalInfo={personalInfo} iconColor="text-slate-600" />
                </SidebarSection>

                {activeSkills.length > 0 && (
                  <SidebarSection title="Skills">
                    <SkillBulletList skills={skills} columns={1} />
                  </SidebarSection>
                )}

                {activeLanguages.length > 0 && (
                  <SidebarSection title="Languages">
                    <div className="space-y-1.5 text-xs text-slate-700">
                      {activeLanguages.map((lang) => (
                        <div key={lang.id} className="flex justify-between items-baseline gap-2 min-w-0">
                          <span className="font-medium min-w-0 break-words flex-1">{lang.name}</span>
                          {lang.proficiency && (
                            <span className="text-slate-500 text-[11px] shrink-0">{lang.proficiency}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </SidebarSection>
                )}

                {activeReferences.length > 0 && (
                  <SidebarSection title="References">
                    <div className="space-y-2.5 text-xs text-slate-700">
                      {activeReferences.map((ref) => (
                        <div key={ref.id} className="min-w-0 break-words">
                          <p className="font-bold text-slate-900 leading-snug break-words">{ref.name}</p>
                          {ref.relationship && (
                            <p className="text-slate-700 leading-snug mt-0.5 break-words">{ref.relationship}</p>
                          )}
                          {ref.company && <p className="text-slate-500 leading-snug break-words">{ref.company}</p>}
                          {(ref.email || ref.phone) && (
                            <p className="text-slate-500 leading-snug mt-0.5 break-all">{ref.email || ref.phone}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </SidebarSection>
                )}
              </aside>

              <main className="px-6 py-7 space-y-6 min-h-full min-w-0 overflow-hidden">
                {summary && (
                  <div>
                    <SectionTitle>Profile</SectionTitle>
                    <p className="text-xs text-slate-600 leading-relaxed break-words">{summary}</p>
                  </div>
                )}

                {activeExperiences.length > 0 && (
                  <div>
                    <SectionTitle>Work Experience</SectionTitle>
                    <div className="space-y-4 min-w-0">
                      {activeExperiences.map((exp) => (
                        <div key={exp.id} className="relative pl-4 min-w-0">
                          <span
                            className={`absolute left-0 ${isForPrint ? "top-[14px]" : "top-[5px]"} w-2 h-2 rounded-xs block`}
                            style={{ background: "var(--accent)" }}
                          />
                          <div className="flex justify-between items-baseline gap-3 min-w-0">
                            <div className="min-w-0 break-words flex-1">
                              <span className="text-sm font-bold text-slate-900">{exp.company}</span>
                              {exp.position && (
                                <span className="text-sm text-slate-700"> — {exp.position}</span>
                              )}
                            </div>
                            <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">
                              {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                            </span>
                          </div>
                          {exp.description && (
                            <DescriptionList description={exp.description} className="text-xs text-slate-600 mt-1 break-words" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeProjects.length > 0 && (
                  <div>
                    <SectionTitle>Projects</SectionTitle>
                    <div className="space-y-4 min-w-0">
                      {activeProjects.map((proj) => (
                        <div key={proj.id} className="relative pl-4 min-w-0">
                          <span
                            className={`absolute left-0 ${isForPrint ? "top-[14px]" : "top-[5px]"} w-2 h-2 rounded-xs block`}
                            style={{ background: "var(--accent)" }}
                          />
                          <div className="flex justify-between items-baseline gap-3 min-w-0">
                            <div className="min-w-0 break-words flex-1">
                              <span className="text-sm font-bold text-slate-900">{proj.name}</span>
                              {proj.link && <span className="text-xs text-slate-500 ml-1.5">({proj.link})</span>}
                            </div>
                            {formatDateRange(proj.startDate || "", proj.endDate || "") && (
                              <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">
                                {formatDateRange(proj.startDate || "", proj.endDate || "")}
                              </span>
                            )}
                          </div>
                          {proj.technologies && (
                            <p className="text-xs text-slate-600 font-medium mt-0.5 break-words">
                              Tech: {proj.technologies}
                            </p>
                          )}
                          {proj.description && (
                            <DescriptionList description={proj.description} className="text-xs text-slate-600 mt-1 break-words" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}


                {activeEducations.length > 0 && (
                  <div>
                    <SectionTitle>Education</SectionTitle>
                    <div className="space-y-3.5 min-w-0">
                      {activeEducations.map((edu) => (
                        <div key={edu.id} className="min-w-0">
                          <div className="flex justify-between items-baseline gap-3 min-w-0">
                            <span className="text-sm font-bold text-slate-900 min-w-0 break-words flex-1">{edu.degree}</span>
                            <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">
                              {formatDateRange(edu.startDate, edu.endDate)}
                            </span>
                          </div>
                          <p className="text-xs text-slate-700 mt-0.5 break-words">
                            {edu.school}
                            {edu.field && ` | ${edu.field}`}
                          </p>
                          {edu.gpa && <p className="text-xs text-slate-500 mt-0.5 break-words">GPA: {edu.gpa}</p>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </main>
            </div>
          </div>
        );

      // Template 3 — Charcoal header, arched photo (Jonathan Patterson style)
      case 3:
        return (
          <div className="template-layout-3 grid grid-cols-[36%_1fr] min-h-[1056px] h-auto bg-white min-w-0 overflow-hidden">
            <aside className="bg-slate-100 min-h-full flex flex-col min-w-0 break-words">
              <div className="px-5 pt-6 pb-5 space-y-6 flex-1 min-w-0">
                <div className="flex justify-center mt-2 mb-4 shrink-0">
                  {showProfile ? (
                    <Avatar url={profile!.url} size={112} ringColor="#ffffff" />
                  ) : (
                    <div className="w-28 h-28 rounded-full bg-slate-200 border-4 border-white" />
                  )}
                </div>
                <SidebarSection title="Contact">
                  <ContactRow personalInfo={personalInfo} />
                </SidebarSection>

                {activeSkills.length > 0 && (
                  <SidebarSection title="Skills">
                    <SkillBulletList skills={skills} columns={1} />
                  </SidebarSection>
                )}

                {activeLanguages.length > 0 && (
                  <SidebarSection title="Languages">
                    <div className="space-y-1.5 text-xs text-slate-700">
                      {activeLanguages.map((lang) => (
                        <div key={lang.id} className="flex justify-between items-baseline gap-2 min-w-0">
                          <span className="font-medium min-w-0 break-words flex-1">{lang.name}</span>
                          {lang.proficiency && (
                            <span className="text-slate-500 text-[11px] shrink-0">{lang.proficiency}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </SidebarSection>
                )}
                
                {activeReferences.length > 0 && (
                  <SidebarSection title="References">
                    <div className="space-y-2 text-xs text-slate-800">
                      {activeReferences.map((ref) => (
                        <div key={ref.id} className="min-w-0 break-words">
                          <p className="text-xs font-bold break-words">{ref.name}</p>
                          {ref.relationship && (
                            <p className="text-xs text-slate-600 break-words">{ref.relationship}</p>
                          )}
                          {ref.company && <p className="text-xs text-slate-500 break-words">{ref.company}</p>}
                        </div>
                      ))}
                    </div>
                  </SidebarSection>
                )}
              </div>
            </aside>

            <main className="min-h-full flex flex-col min-w-0 overflow-hidden">
              <div className="text-white px-6 py-5 shrink-0 min-w-0" style={{ background: "var(--accent)", color: "#ffffff" }}>
                {personalInfo.fullName && (
                  <h1 className="text-2xl font-bold uppercase tracking-wide text-right leading-tight text-white break-words" style={{ color: "#ffffff" }}>
                    {personalInfo.fullName}
                  </h1>
                )}
                {jobTitle && (
                  <p className="text-sm italic text-right mt-1.5 opacity-90 text-white break-words" style={{ color: "#ffffff" }}>{jobTitle}</p>
                )}
              </div>

              <div className="px-6 py-5 space-y-4 flex-1 min-w-0">
                {summary && (
                  <div>
                    <h2 className="text-sm font-bold uppercase tracking-wide border-b border-slate-400 pb-1.5 mb-2.5">
                      Profile Info
                    </h2>
                    <p className="text-xs text-slate-600 leading-relaxed text-justify break-words">{summary}</p>
                  </div>
                )}

                {activeExperiences.length > 0 && (
                  <div className="relative pl-6 min-w-0">
                    <div className="absolute left-2 top-8 bottom-0 w-px bg-slate-300" />
                    <h2 className="text-sm font-bold uppercase tracking-wide border-b border-slate-400 pb-1.5 mb-4">
                      Experience
                    </h2>
                    <div className="space-y-5 min-w-0">
                      {activeExperiences.map((exp) => (
                        <div key={exp.id} className="relative min-w-0">
                          <div className={`absolute -left-[18px] ${isForPrint ? "top-[10px]" : "top-[5px]"} w-3 h-3 rounded-full border-2 border-slate-500 bg-white`} />
                          <div className="flex justify-between items-baseline gap-3 min-w-0">
                            <span className="text-xs font-bold uppercase text-slate-900 min-w-0 break-words flex-1">{exp.position}</span>
                            <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">
                              {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                            </span>
                          </div>
                          <p className="text-xs font-bold uppercase text-slate-700 mt-0.5 break-words">{exp.company}</p>
                          {exp.description && (
                            <DescriptionList description={exp.description} className="text-xs text-slate-600 break-words" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeProjects.length > 0 && (
                  <div className="relative pl-6 min-w-0">
                    <div className="absolute left-2 top-8 bottom-0 w-px bg-slate-300" />
                    <h2 className="text-sm font-bold uppercase tracking-wide border-b border-slate-400 pb-1.5 mb-4">
                      Projects
                    </h2>
                    <div className="space-y-5 min-w-0">
                      {activeProjects.map((proj) => (
                        <div key={proj.id} className="relative min-w-0">
                          <div className={`absolute -left-[18px] ${isForPrint ? "top-[10px]" : "top-[5px]"} w-3 h-3 rounded-full border-2 border-slate-500 bg-white`} />
                          <div className="flex justify-between items-baseline gap-3 min-w-0">
                            <span className="text-xs font-bold uppercase text-slate-900 min-w-0 break-words flex-1">
                              {proj.name}
                            </span>
                            {formatDateRange(proj.startDate || "", proj.endDate || "") && (
                              <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">
                                {formatDateRange(proj.startDate || "", proj.endDate || "")}
                              </span>
                            )}
                          </div>
                          {proj.link && <p className="text-xs text-slate-500 break-words">{proj.link}</p>}
                          {proj.technologies && (
                            <p className="text-xs text-slate-600 font-medium mt-0.5 break-words">
                              Technologies: {proj.technologies}
                            </p>
                          )}
                          {proj.description && (
                            <DescriptionList description={proj.description} className="text-xs text-slate-600 break-words" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}


                {activeEducations.length > 0 && (
                  <div className="min-w-0">
                    <h2 className="text-sm font-bold uppercase tracking-wide border-b border-slate-400 pb-1.5 mb-3">
                      Education
                    </h2>
                    <div className="space-y-3 min-w-0">
                      {activeEducations.map((edu) => (
                        <div key={edu.id} className="min-w-0">
                          <div className="flex justify-between items-baseline gap-3 min-w-0">
                            <span className="text-xs font-bold uppercase text-slate-900 min-w-0 break-words flex-1">{edu.degree}</span>
                            <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">
                              {formatDateRange(edu.startDate, edu.endDate)}
                            </span>
                          </div>
                          <p className="text-xs font-bold uppercase text-slate-700 mt-0.5 break-words">{edu.school}</p>
                          {edu.gpa && <p className="text-xs text-slate-500 mt-0.5 break-words">GPA: {edu.gpa}</p>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </main>
          </div>
        );

      // Template 4 — Clean header with timeline divider (AHMDD SAAH style)
      case 4:
        return (
          <div className="template-layout-4 px-8 py-7 min-h-[1056px] h-auto flex flex-col bg-white">
            <header className="text-center pb-5 mb-6 shrink-0">
              {personalInfo.fullName && (
                <h1 className="text-2xl font-bold uppercase tracking-wide text-slate-800">
                  {personalInfo.fullName}
                </h1>
              )}
              {jobTitle && (
                <p className="text-sm uppercase tracking-[0.2em] text-slate-600 mt-1.5">{jobTitle}</p>
              )}
              <div className="w-full border-b-2 border-slate-300 mt-5" />
            </header>

            <div className="grid grid-cols-[36%_1fr] gap-0 items-stretch flex-1">
              <aside className="pr-6 border-r border-slate-300 space-y-7 min-h-full">
                <SidebarSection title="Contact">
                  <ContactRow personalInfo={personalInfo} />
                </SidebarSection>
                {activeSkills.length > 0 && (
                  <SidebarSection title="Skills">
                    <SkillBulletList skills={skills} columns={1} />
                  </SidebarSection>
                )}
                {activeLanguages.length > 0 && (
                  <SidebarSection title="Languages">
                    <div className="space-y-1.5 text-xs text-slate-700">
                      {activeLanguages.map((lang) => (
                        <div key={lang.id} className="flex justify-between items-baseline">
                          <span className="font-medium">{lang.name}</span>
                          {lang.proficiency && (
                            <span className="text-slate-500 text-[11px]">{lang.proficiency}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </SidebarSection>
                )}
                {activeReferences.length > 0 && (
                  <SidebarSection title="References">
                    <div className="space-y-2.5 text-xs text-slate-700">
                      {activeReferences.map((ref) => (
                        <div key={ref.id}>
                          <p className="font-bold text-slate-900 leading-snug">{ref.name}</p>
                          {ref.relationship && (
                            <p className="text-slate-700 leading-snug mt-0.5">{ref.relationship}</p>
                          )}
                          {ref.company && <p className="text-slate-500 leading-snug">{ref.company}</p>}
                          {(ref.email || ref.phone) && (
                            <p className="text-slate-500 leading-snug mt-0.5">{ref.email || ref.phone}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </SidebarSection>
                )}
              </aside>

              <main className="pl-6 min-w-0 min-h-full">
                {summary && (
                  <TimelineSection
                    icon={<User className="w-3.5 h-3.5" />}
                    titleNode={
                      <h2 className="text-sm font-bold uppercase tracking-wide border-b border-slate-300 pb-1.5 mb-3 w-full">
                        Profile
                      </h2>
                    }
                  >
                    <p className="text-xs text-slate-600 leading-relaxed">{summary}</p>
                  </TimelineSection>
                )}

                {activeExperiences.length > 0 && (
                  <TimelineSection
                    icon={<Briefcase className="w-3.5 h-3.5" />}
                    titleNode={
                      <h2 className="text-sm font-bold uppercase tracking-wide border-b border-slate-300 pb-1.5 mb-3.5 w-full">
                        Work Experience
                      </h2>
                    }
                  >
                    <div className="space-y-4">
                      {activeExperiences.map((exp) => (
                        <div key={exp.id}>
                          <div className="flex justify-between items-baseline gap-3">
                            <span className="text-sm font-bold text-slate-900">{exp.company}</span>
                            <span className="text-xs text-slate-500 whitespace-nowrap uppercase">
                              {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                            </span>
                          </div>
                          {exp.position && <p className="text-xs text-slate-700 mt-0.5">{exp.position}</p>}
                          {exp.description && (
                            <DescriptionList description={exp.description} className="text-xs text-slate-600" />
                          )}
                        </div>
                      ))}
                    </div>
                  </TimelineSection>
                )}

                {activeProjects.length > 0 && (
                  <TimelineSection
                    icon={<FolderKanban className="w-3.5 h-3.5" />}
                    titleNode={
                      <h2 className="text-sm font-bold uppercase tracking-wide border-b border-slate-300 pb-1.5 mb-3.5 w-full">
                        Projects
                      </h2>
                    }
                  >
                    <div className="space-y-4">
                      {activeProjects.map((proj) => (
                        <div key={proj.id}>
                          <div className="flex justify-between items-baseline gap-3">
                            <span className="text-sm font-bold text-slate-900">{proj.name}</span>
                            {formatDateRange(proj.startDate || "", proj.endDate || "") && (
                              <span className="text-xs text-slate-500 whitespace-nowrap uppercase">
                                {formatDateRange(proj.startDate || "", proj.endDate || "")}
                              </span>
                            )}
                          </div>
                          {proj.link && <p className="text-xs text-slate-500 mt-0.5">{proj.link}</p>}
                          {proj.technologies && (
                            <p className="text-xs text-slate-600 font-medium mt-0.5">Tech: {proj.technologies}</p>
                          )}
                          {proj.description && (
                            <DescriptionList description={proj.description} className="text-xs text-slate-600" />
                          )}
                        </div>
                      ))}
                    </div>
                  </TimelineSection>
                )}


                {activeEducations.length > 0 && (
                  <TimelineSection
                    icon={<GraduationCap className="w-3.5 h-3.5" />}
                    titleNode={
                      <h2 className="text-sm font-bold uppercase tracking-wide border-b border-slate-300 pb-1.5 mb-3.5 w-full">
                        Education
                      </h2>
                    }
                    className="mb-0"
                  >
                    <div className="space-y-3.5">
                      {activeEducations.map((edu) => (
                        <div key={edu.id}>
                          <div className="flex justify-between items-baseline gap-3">
                            <span className="text-sm font-bold text-slate-900">{edu.degree}</span>
                            <span className="text-xs text-slate-500 whitespace-nowrap">
                              {formatDateRange(edu.startDate, edu.endDate)}
                            </span>
                          </div>
                          <p className="text-xs text-slate-700 mt-0.5">{edu.school}</p>
                        </div>
                      ))}
                    </div>
                  </TimelineSection>
                )}
              </main>
            </div>
          </div>
        );

      // Template 5 — Blue sidebar with progress bars (Daniel Gallego style)
      case 5:
        return (
          <div className="template-layout-5 grid grid-cols-[40%_1fr] min-h-[1056px] h-auto bg-white">
            <aside className="text-white px-5 py-0 min-h-full flex flex-col" style={{ background: "var(--accent)" }}>
              <div className="flex justify-center pt-4 pb-3 shrink-0">
                <div
                  className="w-full max-w-[200px] pt-3 pb-4 rounded-b-[50%] flex items-end justify-center"
                  style={{ background: "rgba(255,255,255,0.15)" }}
                >
                  {showProfile ? (
                    <img
                      src={profile!.url}
                      alt="Profile"
                      className="w-28 h-28 rounded-full object-cover object-center border-4 border-white resume-profile-img"
                    />
                  ) : (
                    <div className="w-28 h-28 rounded-full bg-white/20 border-4 border-white" />
                  )}
                </div>
              </div>

              <div className="space-y-5 pb-6 flex-1">
                <div>
                  <h3
                    className="text-xs font-bold uppercase tracking-wide text-white border-b border-white/40 pb-2 mb-3"
                    style={{ color: "#ffffff" }}
                  >
                    Contact
                  </h3>
                  <ContactRow personalInfo={personalInfo} variant="light" />
                </div>

                {activeSkills.length > 0 && (
                  <div>
                    <h3
                      className="text-xs font-bold uppercase tracking-wide text-white border-b border-white/40 pb-2 mb-3"
                      style={{ color: "#ffffff" }}
                    >
                      Skills
                    </h3>
                    <div className="w-full space-y-3">
                      {activeSkills.map((skill, i) => {
                        const levels = [95, 88, 82, 75, 90, 85];
                        const level = levels[i % levels.length];
                        return (
                          <div
                            key={skill.id}
                            className="w-full block"
                            style={{ marginBottom: "0.75rem", breakInside: "avoid", pageBreakInside: "avoid" }}
                          >
                            <div
                              className="text-xs font-semibold text-white block mb-2 leading-snug break-words"
                              style={{ color: "#ffffff" }}
                            >
                              {skill.name}
                            </div>
                            <div className="w-full h-1.5 bg-white/30 rounded-full overflow-hidden block">
                              <div
                                className="h-full bg-white rounded-full"
                                style={{ width: `${level}%`, backgroundColor: "#ffffff" }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {activeLanguages.length > 0 && (
                  <div>
                    <h3
                      className="text-xs font-bold uppercase tracking-wide text-white border-b border-white/40 pb-2 mb-3"
                      style={{ color: "#ffffff" }}
                    >
                      Languages
                    </h3>
                    <div className="space-y-2 text-xs text-white" style={{ color: "#ffffff" }}>
                      {activeLanguages.map((lang) => (
                        <div key={lang.id} className="flex flex-col">
                          <span className="font-medium leading-snug text-white" style={{ color: "#ffffff" }}>
                            {lang.name}
                          </span>
                          {lang.proficiency && (
                            <span className="text-white/80 text-[11px] leading-snug" style={{ color: "rgba(255, 255, 255, 0.85)" }}>
                              {lang.proficiency}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </aside>

            <main className="px-4 py-4 min-h-full space-y-4">
              {personalInfo.fullName && (
                <div className="shrink-0">
                  <h1
                    className="text-3xl font-bold uppercase tracking-wide"
                    style={{ color: "var(--accent)" }}
                  >
                    {personalInfo.fullName}
                  </h1>
                  {jobTitle && (
                    <p className="text-sm uppercase tracking-[0.2em] font-semibold text-slate-600 mt-1">
                      {jobTitle}
                    </p>
                  )}
                </div>
              )}

              {summary && (
                <div>
                  <h2
                    className="text-sm font-bold uppercase tracking-wide border-b border-slate-300 pb-1 mb-2.5"
                    style={{ color: "var(--accent)" }}
                  >
                    About Me
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed">{summary}</p>
                </div>
              )}

              {activeExperiences.length > 0 && (
                <div>
                  <h2
                    className="text-sm font-bold uppercase tracking-wide border-b border-slate-300 pb-1 mb-4"
                    style={{ color: "var(--accent)" }}
                  >
                    Work Experience
                  </h2>
                  <div className="space-y-4">
                    {activeExperiences.map((exp) => (
                      <div key={exp.id}>
                        <p className="text-xs text-slate-500">
                          {exp.company}
                          {formatDateRange(exp.startDate, exp.endDate, exp.current) &&
                            ` / ${formatDateRange(exp.startDate, exp.endDate, exp.current)}`}
                        </p>
                        {exp.position && (
                          <p className="text-sm font-bold text-slate-800 mt-0.5">{exp.position}</p>
                        )}
                        {exp.description && (
                          <DescriptionList description={exp.description} className="text-xs text-slate-600" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeProjects.length > 0 && (
                <div>
                  <h2
                    className="text-sm font-bold uppercase tracking-wide border-b border-slate-300 pb-1 mb-4"
                    style={{ color: "var(--accent)" }}
                  >
                    Projects
                  </h2>
                  <div className="space-y-4">
                    {activeProjects.map((proj) => (
                      <div key={proj.id}>
                        <p className="text-xs text-slate-500">
                          {proj.name}
                          {proj.link && ` (${proj.link})`}
                          {formatDateRange(proj.startDate || "", proj.endDate || "") &&
                            ` / ${formatDateRange(proj.startDate || "", proj.endDate || "")}`}
                        </p>
                        {proj.technologies && (
                          <p className="text-xs font-semibold text-slate-700 mt-0.5">Tech: {proj.technologies}</p>
                        )}
                        {proj.description && (
                          <DescriptionList description={proj.description} className="text-xs text-slate-600" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}


              {activeEducations.length > 0 && (
                <div>
                  <h2
                    className="text-sm font-bold uppercase tracking-wide border-b border-slate-300 pb-1 mb-3"
                    style={{ color: "var(--accent)" }}
                  >
                    Education
                  </h2>
                  <div className="space-y-3">
                    {activeEducations.map((edu) => (
                      <div key={edu.id}>
                        <div className="flex justify-between items-baseline gap-3">
                          <span className="text-xs font-bold text-slate-800">{edu.degree}</span>
                          <span className="text-xs text-slate-500 whitespace-nowrap">
                            {formatDateRange(edu.startDate, edu.endDate)}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5">{edu.school}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeReferences.length > 0 && (
                <div>
                  <h2
                    className="text-sm font-bold uppercase tracking-wide border-b border-slate-300 pb-1 mb-3"
                    style={{ color: "var(--accent)" }}
                  >
                    References
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {activeReferences.map((ref) => (
                      <div key={ref.id}>
                        <p className="text-xs font-bold text-slate-800 leading-snug">{ref.name}</p>
                        {ref.relationship && (
                          <p className="text-xs text-slate-600 leading-snug mt-0.5">{ref.relationship}</p>
                        )}
                        {ref.company && <p className="text-xs text-slate-500 leading-snug">{ref.company}</p>}
                        {(ref.email || ref.phone) && (
                          <p className="text-xs text-slate-500 leading-snug mt-0.5">{ref.email || ref.phone}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </main>
          </div>
        );

      // Template 6 — Single column purple accents (Jacqueline Thompson style)
      case 6:
        return (
          <div className="template-layout-6 px-7 py-5 space-y-3.5 min-h-[1056px] h-auto flex flex-col bg-white">
            <div>
              <header className="text-center border-b pb-3 mb-3" style={{ borderColor: "var(--accent-light)" }}>
                {personalInfo.fullName && (
                  <h1
                    className="text-2xl font-bold uppercase tracking-wide mb-1.5"
                    style={{ color: "var(--accent)" }}
                  >
                    {personalInfo.fullName}
                  </h1>
                )}
                <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs text-slate-700">
                  {personalInfo.address && <span>{personalInfo.address}</span>}
                  {personalInfo.phone && (
                    <>
                      <span>•</span>
                      <span>{personalInfo.phone}</span>
                    </>
                  )}
                  {personalInfo.email && (
                    <>
                      <span>•</span>
                      <span>{personalInfo.email}</span>
                    </>
                  )}
                  {personalInfo.website && (
                    <>
                      <span>•</span>
                      <span>{personalInfo.website}</span>
                    </>
                  )}
                </div>
              </header>

              {summary && (
                <section className="border-b pb-3 mb-3" style={{ borderColor: "var(--accent-light)" }}>
                  <h2
                    className="text-xs font-bold uppercase tracking-wide mb-1.5"
                    style={{ color: "var(--accent)" }}
                  >
                    Summary
                  </h2>
                  <p className="text-xs text-slate-700 leading-relaxed">{summary}</p>
                </section>
              )}

              {activeExperiences.length > 0 && (
                <section className="border-b pb-3 mb-3" style={{ borderColor: "var(--accent-light)" }}>
                  <h2
                    className="text-xs font-bold uppercase tracking-wide mb-2.5"
                    style={{ color: "var(--accent)" }}
                  >
                    Work Experience
                  </h2>
                  <div className="space-y-3">
                    {activeExperiences.map((exp) => (
                      <div key={exp.id}>
                        <div className="flex justify-between items-start gap-4">
                          <p className="text-xs font-bold text-slate-900">
                            {exp.position}
                            {exp.company && `, ${exp.company}`}
                          </p>
                          <span className="text-xs text-slate-600 whitespace-nowrap">
                            {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                          </span>
                        </div>
                        {exp.description && (
                          <DescriptionList description={exp.description} className="text-xs text-slate-700" />
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {activeProjects.length > 0 && (
                <section className="border-b pb-3 mb-3" style={{ borderColor: "var(--accent-light)" }}>
                  <h2
                    className="text-xs font-bold uppercase tracking-wide mb-2.5"
                    style={{ color: "var(--accent)" }}
                  >
                    Projects
                  </h2>
                  <div className="space-y-3">
                    {activeProjects.map((proj) => (
                      <div key={proj.id}>
                        <div className="flex justify-between items-start gap-4">
                          <p className="text-xs font-bold text-slate-900">
                            {proj.name}
                            {proj.link && <span className="font-normal text-slate-500 ml-1.5">({proj.link})</span>}
                          </p>
                          {formatDateRange(proj.startDate || "", proj.endDate || "") && (
                            <span className="text-xs text-slate-600 whitespace-nowrap">
                              {formatDateRange(proj.startDate || "", proj.endDate || "")}
                            </span>
                          )}
                        </div>
                        {proj.technologies && (
                          <p className="text-xs text-slate-600 font-medium mt-0.5">Tech: {proj.technologies}</p>
                        )}
                        {proj.description && (
                          <DescriptionList description={proj.description} className="text-xs text-slate-700" />
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}


              {activeEducations.length > 0 && (
                <section className="border-b pb-3 mb-3" style={{ borderColor: "var(--accent-light)" }}>
                  <h2
                    className="text-xs font-bold uppercase tracking-wide mb-2.5"
                    style={{ color: "var(--accent)" }}
                  >
                    Education
                  </h2>
                  <div className="space-y-2">
                    {activeEducations.map((edu) => (
                      <div key={edu.id}>
                        <div className="flex justify-between items-start gap-4">
                          <p className="text-xs font-bold text-slate-900">
                            {edu.degree}
                            {edu.field && ` in ${edu.field}`}
                          </p>
                          <span className="text-xs text-slate-600 whitespace-nowrap">
                            {formatDateRange(edu.startDate, edu.endDate)}
                          </span>
                        </div>
                        <p className="text-xs text-slate-700">{edu.school}</p>
                        {edu.gpa && (
                          <p className="text-xs text-slate-700 mt-0.5" style={{ marginLeft: "0.25rem" }}>
                            • GPA: {edu.gpa}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {activeSkills.length > 0 && (
                <section className="border-b pb-3 mb-3" style={{ borderColor: "var(--accent-light)" }}>
                  <h2
                    className="text-xs font-bold uppercase tracking-wide mb-2"
                    style={{ color: "var(--accent)" }}
                  >
                    Skills
                  </h2>
                  <SkillBulletList skills={skills} columns={3} className="text-xs text-slate-700" />
                </section>
              )}

              {activeLanguages.length > 0 && (
                <section className="border-b pb-3 mb-3" style={{ borderColor: "var(--accent-light)" }}>
                  <h2
                    className="text-xs font-bold uppercase tracking-wide mb-2"
                    style={{ color: "var(--accent)" }}
                  >
                    Languages
                  </h2>
                  <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-slate-700">
                    {activeLanguages.map((lang) => (
                      <div key={lang.id} className="flex items-center gap-1.5">
                        <span className="font-semibold">{lang.name}</span>
                        {lang.proficiency && <span className="text-slate-500">({lang.proficiency})</span>}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {activeReferences.length > 0 && (
                <section className="border-b pb-3 mb-3" style={{ borderColor: "var(--accent-light)" }}>
                  <h2
                    className="text-xs font-bold uppercase tracking-wide mb-2"
                    style={{ color: "var(--accent)" }}
                  >
                    References
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
                    {activeReferences.map((ref) => (
                      <div key={ref.id}>
                        <p className="font-bold text-slate-900 leading-snug">{ref.name}</p>
                        {ref.relationship && (
                          <p className="text-slate-600 text-[11px] leading-snug mt-0.5">{ref.relationship}</p>
                        )}
                        {ref.company && <p className="text-slate-500 text-[11px] leading-snug">{ref.company}</p>}
                        {(ref.email || ref.phone) && (
                          <p className="text-slate-500 text-[11px] leading-snug mt-0.5">{ref.email || ref.phone}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {(personalInfo.linkedin || personalInfo.github) && (
              <section className="pt-1">
                <h2
                  className="text-xs font-bold uppercase tracking-wide mb-2"
                  style={{ color: "var(--accent)" }}
                >
                  Additional Information
                </h2>
                <ul className="text-xs text-slate-700 space-y-1 list-none">
                  {personalInfo.linkedin && (
                    <li className="flex items-center gap-1">
                      <span className="font-bold">LinkedIn:</span> {personalInfo.linkedin}
                    </li>
                  )}
                  {personalInfo.github && (
                    <li className="flex items-center gap-1">
                      <span className="font-bold">GitHub:</span> {personalInfo.github}
                    </li>
                  )}
                </ul>
              </section>
            )}
          </div>
        );

      // Template 7 — Clean two-column layout with boxed skill pills & rating dots (John Aarts style)
      case 7:
        return (
          <div className="template-layout-7 min-h-[1056px] h-auto flex flex-col bg-white px-8 py-5.5">
            {/* Header */}
            <header className="border-b border-slate-300 pb-3 mb-4 shrink-0">
              <div className="flex justify-between items-start gap-4">
                <div>
                  {personalInfo.fullName && (
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight font-montserrat">
                      {personalInfo.fullName}
                    </h1>
                  )}
                  {jobTitle && (
                    <p className="text-sm font-semibold text-slate-600 mt-0.5 font-montserrat">
                      {jobTitle}
                    </p>
                  )}
                </div>
              </div>

              {/* Contact Information Bar */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 mt-3 text-xs border-t border-slate-200 pt-3">
                {personalInfo.phone && (
                  <div className="flex items-center gap-1.5 font-medium text-slate-800">
                    <svg className="w-4 h-4 text-slate-800 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                    <span className="-translate-y-[5.5px] inline-block leading-tight">{personalInfo.phone}</span>
                  </div>
                )}
                {personalInfo.email && (
                  <div className="flex items-center gap-1.5 font-medium text-slate-800">
                    <svg className="w-4 h-4 text-slate-800 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                    <span className="-translate-y-[5.5px] inline-block leading-tight break-all">{personalInfo.email}</span>
                  </div>
                )}
                {personalInfo.address && (
                  <div className="flex items-center gap-1.5 font-medium text-slate-800">
                    <svg className="w-4 h-4 text-slate-800 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                    <span className="-translate-y-[5.5px] inline-block leading-tight">{personalInfo.address}</span>
                  </div>
                )}
                {personalInfo.website && (
                  <div className="flex items-center gap-1.5 font-medium text-slate-800">
                    <svg className="w-4 h-4 text-slate-800 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
                    <span className="-translate-y-[5.5px] inline-block leading-tight break-all">{personalInfo.website}</span>
                  </div>
                )}
                {personalInfo.linkedin && (
                  <div className="flex items-center gap-1.5 font-medium text-slate-800">
                    <svg className="w-4 h-4 text-slate-800 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                    <span className="-translate-y-[5.5px] inline-block leading-tight break-all">{personalInfo.linkedin}</span>
                  </div>
                )}
                {personalInfo.github && (
                  <div className="flex items-center gap-1.5 font-medium text-slate-800">
                    <svg className="w-4 h-4 text-slate-800 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/></svg>
                    <span className="-translate-y-[5.5px] inline-block leading-tight break-all">{personalInfo.github}</span>
                  </div>
                )}
              </div>
            </header>

            {/* Main Content 2 Columns */}
            <div className="grid grid-cols-[60%_1fr] gap-8 flex-1">
              {/* Left Main Column */}
              <div className="space-y-4">
                {summary && (
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-800 pb-1.5 mb-2 leading-normal font-montserrat">
                      SUMMARY
                    </h2>
                    <p className="text-xs text-slate-600 leading-relaxed text-justify break-words">{summary}</p>
                  </div>
                )}

                {activeExperiences.length > 0 && (
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-800 pb-1.5 mb-2 leading-normal font-montserrat">
                      EXPERIENCE
                    </h2>
                    <div className="space-y-3.5">
                      {activeExperiences.map((exp, index) => (
                        <div key={exp.id}>
                          {index > 0 && <div className="border-b border-dashed border-slate-200 my-2.5" />}
                          <div className="space-y-0.5">
                            <h3 className="text-xs font-bold text-slate-900">{exp.position}</h3>
                            <p className="text-xs font-semibold text-slate-700">{exp.company}</p>
                            <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
                              {formatDateRange(exp.startDate, exp.endDate, exp.current) && (
                                <span className="flex items-center gap-1 overflow-visible">
                                  <svg className="w-3.5 h-3.5 overflow-visible shrink-0 text-slate-700 translate-y-[2px]" viewBox="-3 -3 30 30" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2.5" ry="2.5"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
                                  {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                                </span>
                              )}
                            </div>
                            {exp.description && (
                              <DescriptionList description={exp.description} className="text-xs text-slate-600 mt-1.5" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeProjects.length > 0 && (
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-800 pb-1.5 mb-2 leading-normal font-montserrat">
                      PROJECTS
                    </h2>
                    <div className="space-y-3">
                      {activeProjects.map((proj, index) => (
                        <div key={proj.id}>
                          {index > 0 && <div className="border-b border-dashed border-slate-200 my-2.5" />}
                          <div className="flex justify-between items-baseline gap-2">
                            <span className="text-xs font-bold text-slate-900">{proj.name}</span>
                            {formatDateRange(proj.startDate || "", proj.endDate || "") && (
                              <span className="text-[11px] text-slate-500">
                                {formatDateRange(proj.startDate || "", proj.endDate || "")}
                              </span>
                            )}
                          </div>
                          {proj.link && <p className="text-[11px] text-slate-500">{proj.link}</p>}
                          {proj.technologies && (
                            <p className="text-[11px] text-slate-600 font-medium mt-0.5">Tech: {proj.technologies}</p>
                          )}
                          {proj.description && (
                            <DescriptionList description={proj.description} className="text-xs text-slate-600 mt-1" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Sidebar Column */}
              <div className="space-y-4">
                {activeEducations.length > 0 && (
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-800 pb-1.5 mb-2 leading-normal font-montserrat">
                      EDUCATION
                    </h2>
                    <div className="space-y-2.5">
                      {activeEducations.map((edu, index) => (
                        <div key={edu.id}>
                          {index > 0 && <div className="border-b border-dashed border-slate-200 my-2" />}
                          <p className="text-xs font-bold text-slate-900">{edu.degree}{edu.field && ` in ${edu.field}`}</p>
                          <p className="text-xs text-slate-700">{edu.school}</p>
                          {formatDateRange(edu.startDate, edu.endDate) && (
                            <p className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1 overflow-visible">
                              <svg className="w-3.5 h-3.5 overflow-visible shrink-0 text-slate-700 translate-y-[2px]" viewBox="-3 -3 30 30" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2.5" ry="2.5"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
                              {formatDateRange(edu.startDate, edu.endDate)}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeSkills.length > 0 && (
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-800 pb-1.5 mb-2 leading-normal font-montserrat">
                      SKILLS
                    </h2>
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {activeSkills.map((skill) => (
                        <span
                          key={skill.id}
                          className="inline-flex items-center justify-center text-center px-2.5 py-1 text-[11px] font-semibold text-slate-800 bg-slate-100/90 border border-slate-300 rounded-md shadow-2xs leading-normal"
                        >
                          <span className={isForPrint ? "-translate-y-[7px] inline-block" : "-translate-y-[6px] inline-block"}>
                            {skill.name}
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {activeLanguages.length > 0 && (
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-800 pb-1.5 mb-2 leading-normal font-montserrat">
                      LANGUAGES
                    </h2>
                    <div className="space-y-2">
                      {activeLanguages.map((lang) => {
                        const prof = (lang.proficiency || "").toLowerCase();
                        let score = 4;
                        if (prof.includes("native") || prof.includes("fluent") || prof.includes("expert")) score = 5;
                        else if (prof.includes("adv") || prof.includes("proficient")) score = 4;
                        else if (prof.includes("inter")) score = 3;
                        else if (prof.includes("elem") || prof.includes("basic") || prof.includes("begin")) score = 2;

                        return (
                          <div key={lang.id} className="flex justify-between items-center text-xs">
                            <div>
                              <p className="font-bold text-slate-900">{lang.name}</p>
                              {lang.proficiency && (
                                <p className="text-[11px] text-slate-500">{lang.proficiency}</p>
                              )}
                            </div>
                            <div className="flex gap-1">
                              {[1, 2, 3, 4, 5].map((dot) => (
                                <span
                                  key={dot}
                                  className={`w-2 h-2 rounded-full inline-block ${
                                    dot <= score ? "bg-slate-700" : "bg-slate-200"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {activeReferences.length > 0 && (
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-800 pb-1.5 mb-2 leading-normal font-montserrat">
                      REFERENCES
                    </h2>
                    <div className="space-y-2 text-xs text-slate-700">
                      {activeReferences.map((ref) => (
                        <div key={ref.id}>
                          <p className="font-bold text-slate-900">{ref.name}</p>
                          {ref.relationship && <p className="text-[11px] text-slate-600">{ref.relationship}</p>}
                          {ref.company && <p className="text-[11px] text-slate-500">{ref.company}</p>}
                          {(ref.email || ref.phone) && <p className="text-[11px] text-slate-500">{ref.email || ref.phone}</p>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      // Template 8 — Olive Framed Layout with rectangular boxed sidebar (Maya Blake style)
      case 8:
        return (
          <div className="template-layout-8 min-h-[1056px] h-auto flex flex-col bg-white p-6 border-2 border-slate-300">
            {/* Top Large Name Header */}
            <header className="mb-6 pb-2 border-b border-slate-200">
              {personalInfo.fullName && (
                <h1 className="text-4xl font-extrabold text-[#3d4b26] tracking-tight font-montserrat">
                  {personalInfo.fullName}
                </h1>
              )}
            </header>

            {/* Main Content 2 Columns */}
            <div className="grid grid-cols-[33%_1fr] gap-6 flex-1 items-stretch">
              {/* Left Boxed Sidebar Container */}
              <aside className="border border-[#3d4b26] p-5 space-y-6 bg-white flex flex-col justify-between">
                <div className="space-y-6">
                  {summary && (
                    <div>
                      <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#3d4b26] mb-2 font-montserrat">
                        OBJECTIVE
                      </h2>
                      <p className="text-xs text-slate-700 leading-relaxed break-words">{summary}</p>
                    </div>
                  )}

                  {activeSkills.length > 0 && (
                    <div>
                      <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#3d4b26] mb-2 font-montserrat">
                        SKILLS
                      </h2>
                      <ul className="space-y-1 text-xs text-slate-700 font-medium">
                        {activeSkills.map((s) => (
                          <li key={s.id}>{s.name}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {activeLanguages.length > 0 && (
                    <div>
                      <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#3d4b26] mb-2 font-montserrat">
                        LANGUAGES
                      </h2>
                      <ul className="space-y-1 text-xs text-slate-700">
                        {activeLanguages.map((lang) => (
                          <li key={lang.id}>
                            <span className="font-semibold">{lang.name}</span>
                            {lang.proficiency && <span className="text-slate-500 text-[11px] block">{lang.proficiency}</span>}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Contact Info stacked inside box */}
                  <div className="space-y-3 pt-2 border-t border-slate-200">
                    {personalInfo.address && (
                      <div>
                        <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#3d4b26]">ADDRESS</p>
                        <p className="text-xs text-slate-700 whitespace-pre-line">{personalInfo.address}</p>
                      </div>
                    )}
                    {personalInfo.phone && (
                      <div>
                        <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#3d4b26]">PHONE</p>
                        <p className="text-xs text-slate-700">{personalInfo.phone}</p>
                      </div>
                    )}
                    {personalInfo.email && (
                      <div>
                        <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#3d4b26]">EMAIL</p>
                        <p className="text-xs text-slate-700 break-all">{personalInfo.email}</p>
                      </div>
                    )}
                    {personalInfo.website && (
                      <div>
                        <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#3d4b26]">WEBSITE</p>
                        <p className="text-xs text-slate-700 break-all">{personalInfo.website}</p>
                      </div>
                    )}
                  </div>
                </div>
              </aside>

              {/* Right Main Column */}
              <main className="space-y-6 py-1">
                {activeExperiences.length > 0 && (
                  <div>
                    <h2 className="text-sm font-extrabold uppercase tracking-widest text-[#3d4b26] mb-3 font-montserrat">
                      EXPERIENCE
                    </h2>
                    <div className="space-y-4">
                      {activeExperiences.map((exp) => (
                        <div key={exp.id} className="space-y-1">
                          {formatDateRange(exp.startDate, exp.endDate, exp.current) && (
                            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                              {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                            </p>
                          )}
                          <p className="text-xs font-bold text-slate-900">
                            {exp.position}{exp.company && ` · ${exp.company}`}
                          </p>
                          {exp.description && (
                            <DescriptionList description={exp.description} className="text-xs text-slate-700 mt-1" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeEducations.length > 0 && (
                  <div>
                    <h2 className="text-sm font-extrabold uppercase tracking-widest text-[#3d4b26] mb-3 font-montserrat">
                      EDUCATION
                    </h2>
                    <div className="space-y-3">
                      {activeEducations.map((edu) => (
                        <div key={edu.id}>
                          <p className="text-xs font-bold text-slate-900">
                            {edu.school}
                          </p>
                          <p className="text-xs text-slate-700 mt-0.5">
                            {edu.degree}{edu.field && ` in ${edu.field}`}
                            {formatDateRange(edu.startDate, edu.endDate) && (
                              <span className="text-slate-500 font-normal"> ({formatDateRange(edu.startDate, edu.endDate)})</span>
                            )}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeProjects.length > 0 && (
                  <div>
                    <h2 className="text-sm font-extrabold uppercase tracking-widest text-[#3d4b26] mb-3 font-montserrat">
                      PROJECTS
                    </h2>
                    <div className="space-y-3">
                      {activeProjects.map((proj) => (
                        <div key={proj.id}>
                          <div className="flex justify-between items-baseline gap-2">
                            <span className="text-xs font-bold text-slate-900">{proj.name}</span>
                            {formatDateRange(proj.startDate || "", proj.endDate || "") && (
                              <span className="text-[11px] text-slate-500">
                                {formatDateRange(proj.startDate || "", proj.endDate || "")}
                              </span>
                            )}
                          </div>
                          {proj.link && <p className="text-[11px] text-slate-500">{proj.link}</p>}
                          {proj.description && (
                            <DescriptionList description={proj.description} className="text-xs text-slate-700 mt-1" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeReferences.length > 0 && (
                  <div>
                    <h2 className="text-sm font-extrabold uppercase tracking-widest text-[#3d4b26] mb-2 font-montserrat">
                      REFERENCES
                    </h2>
                    <div className="space-y-2 text-xs text-slate-700">
                      {activeReferences.map((ref) => (
                        <div key={ref.id}>
                          <p className="font-bold text-slate-900">{ref.name}</p>
                          {ref.relationship && <p className="text-[11px] text-slate-600">{ref.relationship}</p>}
                          {ref.company && <p className="text-[11px] text-slate-500">{ref.company}</p>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </main>
            </div>
          </div>
        );

      // Template 9 — Terracotta Highlight Badges with right-aligned contact (Thomas Beasley style)
      case 9:
        return (
          <div className="template-layout-9 min-h-[1056px] h-auto flex flex-col bg-white px-8 py-5.5 space-y-4">
            {/* Header */}
            <header className="border-b-2 border-[#c86d51] pb-3 shrink-0">
              <div className="flex justify-between items-start gap-4">
                <div>
                  {personalInfo.fullName && (
                    <h1 className="text-3xl font-extrabold text-slate-900 uppercase tracking-tight font-montserrat">
                      {personalInfo.fullName}
                    </h1>
                  )}
                  {jobTitle && (
                    <p className="text-xs font-bold uppercase tracking-widest text-[#c86d51] mt-1 font-montserrat">
                      {jobTitle}
                    </p>
                  )}
                </div>

                {/* Contact Right-Aligned */}
                <div className="text-right space-y-1 text-xs text-slate-700">
                  {personalInfo.phone && (
                    <div className="flex items-center justify-end gap-1.5">
                      <span>{personalInfo.phone}</span>
                      <span className="font-extrabold text-[#c86d51] uppercase text-[10px]">PHONE ◆</span>
                    </div>
                  )}
                  {personalInfo.address && (
                    <div className="flex items-center justify-end gap-1.5">
                      <span>{personalInfo.address}</span>
                      <span className="font-extrabold text-[#c86d51] uppercase text-[10px]">ADDRESS ◆</span>
                    </div>
                  )}
                  {personalInfo.email && (
                    <div className="flex items-center justify-end gap-1.5">
                      <span className="break-all">{personalInfo.email}</span>
                      <span className="font-extrabold text-[#c86d51] uppercase text-[10px]">EMAIL ◆</span>
                    </div>
                  )}
                </div>
              </div>
            </header>

            {/* Single Column Content */}
            <main className="space-y-2.5 flex-1">
              {summary && (
                <div>
                  <span className="inline-flex items-center bg-[#f6d6c9] text-[#7c2d12] px-2.5 py-1 font-extrabold text-xs tracking-wider uppercase rounded-xs mb-1 font-montserrat">
                    <span className={isForPrint ? "-translate-y-[6px] inline-block" : "-translate-y-[2px] inline-block"}>
                      SUMMARY
                    </span>
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed text-justify break-words mt-0.5">{summary}</p>
                </div>
              )}

              {activeEducations.length > 0 && (
                <div>
                  <span className="inline-flex items-center bg-[#f6d6c9] text-[#7c2d12] px-2.5 py-1 font-extrabold text-xs tracking-wider uppercase rounded-xs mb-1 font-montserrat">
                    <span className={isForPrint ? "-translate-y-[6px] inline-block" : "-translate-y-[2px] inline-block"}>
                      EDUCATION
                    </span>
                  </span>
                  <div className="space-y-2">
                    {activeEducations.map((edu) => (
                      <div key={edu.id} className="space-y-0.5">
                        <p className="text-xs font-bold text-[#c86d51]">
                          {edu.degree}{edu.field && ` in ${edu.field}`}
                        </p>
                        <p className="text-xs text-slate-600">
                          {formatDateRange(edu.startDate, edu.endDate)}
                          {edu.school && ` | ${edu.school}`}
                        </p>
                        {edu.gpa && <p className="text-xs text-slate-500">GPA: {edu.gpa}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeExperiences.length > 0 && (
                <div>
                  <span className="inline-flex items-center bg-[#f6d6c9] text-[#7c2d12] px-2.5 py-1 font-extrabold text-xs tracking-wider uppercase rounded-xs mb-1 font-montserrat">
                    <span className={isForPrint ? "-translate-y-[6px] inline-block" : "-translate-y-[2px] inline-block"}>
                      RELEVANT EXPERIENCE
                    </span>
                  </span>
                  <div className="space-y-2.5">
                    {activeExperiences.map((exp) => (
                      <div key={exp.id} className="space-y-0.5">
                        <p className="text-xs font-bold text-[#c86d51]">
                          {exp.position}
                        </p>
                        <p className="text-xs text-slate-600">
                          {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                          {exp.company && ` | ${exp.company}`}
                        </p>
                        {exp.description && (
                          <div className="mt-0.5">
                            <DescriptionList description={exp.description} className="text-xs text-slate-700" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeProjects.length > 0 && (
                <div>
                  <span className="inline-flex items-center bg-[#f6d6c9] text-[#7c2d12] px-2.5 py-1 font-extrabold text-xs tracking-wider uppercase rounded-xs mb-1 font-montserrat">
                    <span className={isForPrint ? "-translate-y-[6px] inline-block" : "-translate-y-[2px] inline-block"}>
                      PROJECTS
                    </span>
                  </span>
                  <div className="space-y-2">
                    {activeProjects.map((proj) => (
                      <div key={proj.id} className="space-y-0.5">
                        <p className="text-xs font-bold text-[#c86d51]">
                          {proj.name}
                          {proj.link && <span className="font-normal text-slate-500 ml-2">({proj.link})</span>}
                        </p>
                        {proj.technologies && (
                          <p className="text-xs text-slate-600 font-medium">Tech: {proj.technologies}</p>
                        )}
                        {proj.description && (
                          <DescriptionList description={proj.description} className="text-xs text-slate-700 mt-0.5" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSkills.length > 0 && (
                <div>
                  <span className="inline-flex items-center bg-[#f6d6c9] text-[#7c2d12] px-2.5 py-1 font-extrabold text-xs tracking-wider uppercase rounded-xs mb-1 font-montserrat">
                    <span className={isForPrint ? "-translate-y-[6px] inline-block" : "-translate-y-[2px] inline-block"}>
                      KEY SKILLS
                    </span>
                  </span>
                  <div className="grid grid-cols-4 gap-x-3 gap-y-1 text-xs text-slate-700 pt-0.5">
                    {activeSkills.map((s) => (
                      <div key={s.id} className="flex items-center gap-1.5">
                        <span className="text-[#c86d51] text-[10px]">◆</span>
                        <span>{s.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeLanguages.length > 0 && (
                <div>
                  <span className="inline-flex items-center bg-[#f6d6c9] text-[#7c2d12] px-2.5 py-1 font-extrabold text-xs tracking-wider uppercase rounded-xs mb-1 font-montserrat">
                    <span className={isForPrint ? "-translate-y-[6px] inline-block" : "-translate-y-[2px] inline-block"}>
                      LANGUAGES
                    </span>
                  </span>
                  <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-slate-700 pt-0.5">
                    {activeLanguages.map((lang) => (
                      <div key={lang.id} className="flex items-center gap-1.5">
                        <span className="text-[#c86d51] text-[10px]">◆</span>
                        <span className="font-semibold">{lang.name}</span>
                        {lang.proficiency && <span className="text-slate-500">({lang.proficiency})</span>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeReferences.length > 0 && (
                <div>
                  <span className="inline-flex items-center bg-[#f6d6c9] text-[#7c2d12] px-2.5 py-1 font-extrabold text-xs tracking-wider uppercase rounded-xs mb-1 font-montserrat">
                    <span className={isForPrint ? "-translate-y-[6px] inline-block" : "-translate-y-[2px] inline-block"}>
                      REFERENCES
                    </span>
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700 pt-0.5">
                    {activeReferences.map((ref) => (
                      <div key={ref.id} className="flex items-start gap-1.5">
                        <span className="text-[#c86d51] text-[10px] mt-0.5">◆</span>
                        <div>
                          <p className="font-bold text-slate-900">{ref.name}</p>
                          {ref.relationship && <p className="text-[11px] text-slate-600">{ref.relationship}</p>}
                          {ref.company && <p className="text-[11px] text-slate-500">{ref.company}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </main>
          </div>
        );

      default:
        return null;
    }
  };

  const printClasses = `resume-print bg-white shadow-lg template-${templateData.id} ${
    fullBleed ? "p-0" : "p-0"
  }`;

  return (
    <div className="w-full relative max-w-full overflow-visible">
      <div
        id="resume-preview-print"
        aria-hidden="true"
        className={printClasses}
        style={{
          position: "absolute",
          left: "-9999px",
          top: 0,
          width: "8.5in",
          minHeight: "11in",
          height: "auto",
          padding: 0,
          margin: 0,
          overflow: "visible",
          whiteSpace: "normal",
          backgroundColor: "#ffffff",
        }}
      >
        <RenderTemplate isForPrint={true} />
      </div>

      <div
        id="resume-preview"
        className={`${printClasses} relative z-0 w-[8.5in] min-w-[8.5in] mx-auto min-h-[1056px] h-auto overflow-visible`}
      >
        <RenderTemplate isForPrint={false} />
      </div>
    </div>
  );
}

export default memo(ResumePreview);
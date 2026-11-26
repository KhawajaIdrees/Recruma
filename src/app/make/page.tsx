"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/components/navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { templates } from "@/lib/templateData";
import PersonalInfoSection from "@/components/PersonalInfoSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import EducationSection from "@/components/EducationSection";
import SkillsSection from "@/components/SkillsSection";
import LanguagesSection from "@/components/LanguagesSection";
import ReferencesSection from "@/components/ReferencesSection";
import SummarySection from "@/components/SummarySection";
import ProfilePictureSection from "@/components/ProfilePictureSection";
import type { PersonalInfo, Experience, Project, Education, Skill, Language, Reference, ProfilePicture } from "@/components/types";
import { useDialog } from "@/components/ui/DialogProvider";

const SAMPLE_AI_PROMPT = `My name is Richard Sanchez and I am a Marketing Manager based in 123 Anywhere St., Any City at phone +123-456-7890, email hello@reallygreatsite.com, and website www.reallygreatsite.com. I am a results-driven marketing professional with 8+ years of experience building brand awareness, leading cross-functional campaigns, and driving measurable revenue growth across B2B and B2C markets. I specialize in digital marketing strategy, content development, and data-driven campaign optimization.

I currently work at Borcelle Studio as Marketing Manager & Specialist from 2030 to Present, where I lead integrated marketing campaigns across social, email, and paid channels; manage a $500K annual marketing budget and improve ROI by 35%; and collaborate with sales and product teams to launch new offerings. Before that, I was Marketing Manager at Fauget Studio from 2025 to 2029, where I developed brand positioning, grew social engagement by 120%, and managed PR and partnership initiatives. I also worked as Marketing Specialist at Studio Shodwe from 2024 to 2025, supporting campaign execution, market research, and client reporting.

I have a Master of Business Management from Wardiere University School of Business (2029-2031) with GPA 3.8/4.0, and a Bachelor of Commerce in Marketing from Wardiere University (2025-2029) with GPA 3.6/4.0.

My skills include Project Management, Public Relations, Teamwork, Time Management, Leadership, Effective Communication, Critical Thinking, Digital Marketing, SEO, Google Analytics, Content Strategy, and Brand Development. I speak English (Fluent), French (Fluent), Spanish (Intermediate), and German (Basic). I am seeking a senior marketing leadership role where I can drive brand growth and mentor high-performing teams.`;

function ResumeBuilderFormContent() {
  const searchParams = useSearchParams();
  const templateParam = searchParams.get("template");
  const [selectedTemplate, setSelectedTemplate] = useState<number>(
    templateParam ? parseInt(templateParam) : 1
  );
  const templateData = templates.find(t => t.id === selectedTemplate) || templates[0];
  const router = useRouter();
  const dialog = useDialog();

  // Keep selectedTemplate in sync with query param and localStorage
  useEffect(() => {
    const param = searchParams.get("template");
    const num = param ? parseInt(param) : NaN;
    if (!isNaN(num) && num !== selectedTemplate) {
      setSelectedTemplate(num);
    }
  }, [searchParams]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("selectedTemplate");
      if (!searchParams.get("template") && saved) {
        const num = parseInt(saved);
        if (!isNaN(num) && num !== selectedTemplate) setSelectedTemplate(num);
      }
    } catch (e) {}
  }, []);

  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    linkedin: "",
    github: "",
    website: "",
  });
  const [showExperience, setShowExperience] = useState(true);
  const [experiences, setExperiences] = useState<Experience[]>([
    {
      id: "init-exp-1",
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      description: "",
      current: false,
    },
  ]);
  const [showProjects, setShowProjects] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [educations, setEducations] = useState<Education[]>([
    {
      id: "init-edu-1",
      school: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
      gpa: "",
    },
  ]);
  const [skills, setSkills] = useState<Skill[]>([{ id: "init-skill-1", name: "" }]);
  const [languages, setLanguages] = useState<Language[]>([
    { id: "init-lang-1", name: "", proficiency: "" },
  ]);
  const [references, setReferences] = useState<Reference[]>([]);
  const [summary, setSummary] = useState("");
  const [profile, setProfile] = useState<ProfilePicture | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [showAiModal, setShowAiModal] = useState(false);
  const [isImproving, setIsImproving] = useState(false);
  const [improveSuccess, setImproveSuccess] = useState(false);

  // Restore only when returning from preview to edit (?edit=1). Otherwise start blank (no mock / no silent session restore).
  useEffect(() => {
    try {
      if (searchParams.get("edit") !== "1") return;
      const saved = localStorage.getItem("resumeData");
      if (!saved) return;
      const data = JSON.parse(saved);
      if (data.personalInfo) setPersonalInfo(data.personalInfo);
      if (data.experiences) setExperiences(data.experiences);
      if (data.projects) setProjects(data.projects);
      if (data.showExperience !== undefined) setShowExperience(data.showExperience);
      if (data.showProjects !== undefined) setShowProjects(data.showProjects);
      if (data.educations) setEducations(data.educations);
      if (data.skills) setSkills(data.skills);
      if (data.languages) setLanguages(data.languages);
      if (data.references) setReferences(data.references);
      if (data.summary !== undefined) setSummary(data.summary);
      if (data.profile !== undefined) setProfile(data.profile);
      if (data.template) setSelectedTemplate(data.template);
    } catch (e) {}
  }, [searchParams]);


  const addExperience = () => {
    setExperiences([
      ...experiences,
      {
        id: crypto.randomUUID(),
        company: "",
        position: "",
        startDate: "",
        endDate: "",
        description: "",
        current: false,
      },
    ]);
  };

  const removeExperience = (id: string) => {
    setExperiences(experiences.filter((exp) => exp.id !== id));
  };

  const updateExperience = (
    id: string,
    field: keyof Experience,
    value: string | boolean,
  ) => {
    setExperiences(
      experiences.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp,
      ),
    );
  };

  const addProject = () => {
    setProjects([
      ...projects,
      {
        id: crypto.randomUUID(),
        name: "",
        link: "",
        startDate: "",
        endDate: "",
        description: "",
        technologies: "",
      },
    ]);
  };

  const removeProject = (id: string) => {
    setProjects(projects.filter((p) => p.id !== id));
  };

  const updateProject = (
    id: string,
    field: keyof Project,
    value: string,
  ) => {
    setProjects(
      projects.map((proj) =>
        proj.id === id ? { ...proj, [field]: value } : proj,
      ),
    );
  };

  const addEducation = () => {
    setEducations([
      ...educations,
      {
        id: crypto.randomUUID(),
        school: "",
        degree: "",
        field: "",
        startDate: "",
        endDate: "",
        gpa: "",
      },
    ]);
  };

  const removeEducation = (id: string) => {
    setEducations(educations.filter((edu) => edu.id !== id));
  };

  const updateEducation = (
    id: string,
    field: keyof Education,
    value: string,
  ) => {
    setEducations(
      educations.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu,
      ),
    );
  };

  const addSkill = () => {
    setSkills([...skills, { id: crypto.randomUUID(), name: "" }]);
  };

  const removeSkill = (id: string) => {
    setSkills(skills.filter((skill) => skill.id !== id));
  };

  const updateSkill = (id: string, value: string) => {
    setSkills(
      skills.map((skill) =>
        skill.id === id ? { ...skill, name: value } : skill,
      ),
    );
  };

  const addLanguage = () => {
    setLanguages([...languages, { id: crypto.randomUUID(), name: "", proficiency: "" }]);
  };

  const removeLanguage = (id: string) => {
    setLanguages(languages.filter((lang) => lang.id !== id));
  };

  const updateLanguage = (id: string, field: keyof Language, value: string) => {
    setLanguages(
      languages.map((lang) =>
        lang.id === id ? { ...lang, [field]: value } : lang,
      ),
    );
  };

  const addReference = () => {
    setReferences([
      ...references,
      { id: crypto.randomUUID(), name: "", relationship: "", company: "", email: "" },
    ]);
  };

  const removeReference = (id: string) => {
    setReferences(references.filter((ref) => ref.id !== id));
  };

  const updateReference = (id: string, field: keyof Reference, value: string) => {
    setReferences(
      references.map((ref) =>
        ref.id === id ? { ...ref, [field]: value } : ref,
      ),
    );
  };

  const handleSave = () => {
    const resumeData = {
      template: selectedTemplate,
      personalInfo,
      experiences,
      projects,
      showExperience,
      showProjects,
      educations,
      skills,
      languages,
      references,
      summary,
      profile,
    };
    localStorage.setItem("resumeData", JSON.stringify(resumeData));
    localStorage.setItem("selectedTemplate", String(selectedTemplate));
  };


  const handleGenerateResume = () => {
    handleSave();
    router.push(`/make/preview?template=${selectedTemplate}`);
  };

  const handleGenerateWithAI = async () => {
    if (!aiPrompt.trim()) {
      dialog.alert({
        title: "Prompt needed",
        message: "Please enter a short description of your background, experience, and skills.",
        variant: "warning",
      });
      return;
    }

    setIsGenerating(true);
    try {
      const response = await fetch("/api/generate-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: aiPrompt,
          existingData: {
            personalInfo,
            experiences,
            educations,
            skills,
            languages,
            references,
            summary,
          },
        }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(
          typeof result.error === "string"
            ? result.error
            : "Failed to generate resume",
        );
      }

      if (result.success && result.data) {
        type AIRecord = Record<string, unknown>;
        const asObject = (value: unknown): AIRecord =>
          value && typeof value === "object" && !Array.isArray(value)
            ? value as AIRecord
            : {};
        const parseJson = (value: string): unknown => {
          const trimmed = value.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
          try {
            return JSON.parse(trimmed);
          } catch {
            const start = Math.min(
              ...[trimmed.indexOf("{"), trimmed.indexOf("[")].filter((index) => index >= 0),
            );
            const end = Math.max(trimmed.lastIndexOf("}"), trimmed.lastIndexOf("]"));
            if (!Number.isFinite(start) || end <= start) return null;
            try {
              return JSON.parse(trimmed.slice(start, end + 1));
            } catch {
              return null;
            }
          }
        };
        const asRecord = (value: unknown): AIRecord => {
          if (typeof value === "string") {
            const parsed = parseJson(value);
            return asObject(parsed);
          }
          return asObject(value);
        };
        const normalizeKey = (key: string) => key.toLowerCase().replace(/[^a-z0-9]/g, "");
        const read = (object: AIRecord, ...keys: string[]): unknown => {
          const wanted = new Set(keys.map(normalizeKey));
          const entry = Object.entries(object).find(([key]) =>
            wanted.has(normalizeKey(key)),
          );
          return entry?.[1];
        };
        const text = (value: unknown): string => {
          if (typeof value === "string" || typeof value === "number") {
            return String(value).trim();
          }
          if (Array.isArray(value)) {
            return value.map(text).filter(Boolean).join("\n");
          }
          return "";
        };
        const resumeSectionKeys = [
          "personalInfo",
          "personalInformation",
          "personalDetails",
          "contact",
          "contactInfo",
          "contactInformation",
          "fullName",
          "name",
          "email",
          "summary",
          "professionalSummary",
          "experiences",
          "experience",
          "workExperience",
          "professionalExperience",
          "employment",
          "employmentHistory",
          "education",
          "educations",
          "educationHistory",
          "educationalBackground",
          "projects",
          "skills",
          "technicalSkills",
          "skillSet",
          "languages",
          "spokenLanguages",
          "references",
        ];
        const wrapperKeys = new Set(
          ["resume", "resumeData", "generatedResume", "result", "data", "output", "content", "response"]
            .map(normalizeKey),
        );
        const findResumeData = (value: unknown, depth = 0): AIRecord => {
          if (depth > 6) return {};
          if (typeof value === "string") {
            const parsed = parseJson(value);
            return parsed === null ? {} : findResumeData(parsed, depth + 1);
          }
          if (Array.isArray(value)) {
            for (const entry of value) {
              const found = findResumeData(entry, depth + 1);
              if (Object.keys(found).length) return found;
            }
            return {};
          }
          const candidate = asObject(value);
          if (!Object.keys(candidate).length) return {};
          if (resumeSectionKeys.some((key) => read(candidate, key) !== undefined)) {
            return candidate;
          }

          for (const [key, nestedValue] of Object.entries(candidate)) {
            if (
              (typeof nestedValue === "string" && wrapperKeys.has(normalizeKey(key))) ||
              (nestedValue && typeof nestedValue === "object")
            ) {
              const nestedData = findResumeData(nestedValue, depth + 1);
              if (Object.keys(nestedData).length) return nestedData;
            }
          }

          return {};
        };
        const data = findResumeData(result.data);
        if (!Object.keys(data).length) {
          console.error("AI response did not contain recognizable resume fields:", Object.keys(asObject(result.data)));
          throw new Error("The AI response format was not recognized. Please try again.");
        }
        const section = (...keys: string[]): unknown[] => {
          let value = read(data, ...keys);
          if (typeof value === "string") {
            const parsed = parseJson(value);
            if (parsed !== null) value = parsed;
          }
          if (Array.isArray(value)) return value;
          if (value && typeof value === "object") return [value];
          if (typeof value === "string" && value.trim()) {
            return value.split(/\n|,(?!\s*(?:Inc|LLC|Ltd)\b)/i).filter(Boolean);
          }
          return [];
        };
        let filledCount = 0;

        const generatedPersonalInfo = asRecord(
          read(data, "personalInfo", "personalInformation", "personalDetails", "contactInfo", "contactDetails", "contact"),
        );
        const personalFields = {
          fullName: text(read(generatedPersonalInfo, "fullName", "name")),
          email: text(read(generatedPersonalInfo, "email")),
          phone: text(read(generatedPersonalInfo, "phone", "phoneNumber", "mobile")),
          address: text(read(generatedPersonalInfo, "address", "location", "city")),
          linkedin: text(read(generatedPersonalInfo, "linkedin", "linkedInUrl")),
          github: text(read(generatedPersonalInfo, "github", "githubUrl")),
          website: text(read(generatedPersonalInfo, "website", "portfolio", "websiteUrl")),
        };
        if (!Object.values(personalFields).some(Boolean)) {
          personalFields.fullName = text(read(data, "fullName", "name"));
          personalFields.email = text(read(data, "email"));
          personalFields.phone = text(read(data, "phone", "phoneNumber", "mobile"));
          personalFields.address = text(read(data, "address", "location", "city"));
          personalFields.linkedin = text(read(data, "linkedin", "linkedInUrl"));
          personalFields.github = text(read(data, "github", "githubUrl"));
          personalFields.website = text(read(data, "website", "portfolio", "websiteUrl"));
        }
        if (Object.values(personalFields).some(Boolean)) {
          filledCount += Object.values(personalFields).filter(Boolean).length;
          setPersonalInfo((prev) => ({
            ...prev,
            ...Object.fromEntries(
              Object.entries(personalFields).filter(([, value]) => value),
            ),
          }));
        }

        const generatedSummary = text(read(data, "summary", "professionalSummary", "profile"));
        if (generatedSummary) {
          setSummary(generatedSummary);
          filledCount++;
        }

        const generatedExperiences = section("experiences", "experience", "workExperience", "professionalExperience", "workHistory", "employment", "employmentHistory")
          .map((value) => {
            const exp = asObject(value);
            const endDate = text(read(exp, "endDate", "to", "end"));
            const experience: Experience = {
              id: crypto.randomUUID(),
              company: text(read(exp, "company", "companyName", "employer", "organization")),
              position: text(read(exp, "position", "title", "jobTitle", "role")),
              startDate: text(read(exp, "startDate", "from", "start")),
              endDate: endDate.toLowerCase() === "present" ? "" : endDate,
              description: text(read(exp, "description", "responsibilities", "achievements", "highlights")),
              current: endDate.toLowerCase() === "present" || read(exp, "current", "isCurrent") === true,
            };
            return experience.company || experience.position || experience.description ? experience : null;
          })
          .filter((value): value is Experience => value !== null);
        if (generatedExperiences.length) {
          setExperiences(generatedExperiences);
          setShowExperience(true);
          filledCount += generatedExperiences.length;
        }

        const generatedEducations = section("educations", "education", "educationHistory", "educationalBackground")
          .map((value) => {
            const edu = asObject(value);
            const education: Education = {
              id: crypto.randomUUID(),
              school: text(read(edu, "school", "institution", "institutionName", "university", "college")),
              degree: text(read(edu, "degree", "qualification")),
              field: text(read(edu, "field", "fieldOfStudy", "major")),
              startDate: text(read(edu, "startDate", "from", "start")),
              endDate: text(read(edu, "endDate", "to", "end", "graduationYear")),
              gpa: text(read(edu, "gpa", "grade")),
            };
            return education.school || education.degree || education.field ? education : null;
          })
          .filter((value): value is Education => value !== null);
        if (generatedEducations.length) {
          setEducations(generatedEducations);
          filledCount += generatedEducations.length;
        }

        const generatedProjects = section("projects", "portfolioProjects")
          .map((value) => {
            const project = asObject(value);
            const entry: Project = {
              id: crypto.randomUUID(),
              name: text(read(project, "name", "title", "projectName")),
              link: text(read(project, "link", "url")),
              startDate: text(read(project, "startDate", "from", "start")),
              endDate: text(read(project, "endDate", "to", "end")),
              description: text(read(project, "description", "details")),
              technologies: text(read(project, "technologies", "techStack", "tools")),
            };
            return entry.name || entry.description ? entry : null;
          })
          .filter((value): value is Project => value !== null);
        if (generatedProjects.length) {
          setProjects(generatedProjects);
          setShowProjects(true);
          filledCount += generatedProjects.length;
        }

        const generatedSkills = section("skills", "technicalSkills", "skillSet")
          .flatMap((value) => {
            if (typeof value === "string") return value.split(/[,;\n]/);
            const skill = asObject(value);
            return [text(read(skill, "name", "skill", "value"))];
          })
          .map((name) => name.replace(/\s+/g, " ").trim())
          .filter((name, index, values) => name && values.indexOf(name) === index);
        if (generatedSkills.length) {
          setSkills(generatedSkills.map((name) => ({ id: crypto.randomUUID(), name })));
          filledCount += generatedSkills.length;
        }

        const generatedLanguages = section("languages", "spokenLanguages")
          .map((value) => {
            const language = typeof value === "string"
              ? { name: value, proficiency: "" }
              : asObject(value);
            return {
              id: crypto.randomUUID(),
              name: text(read(language, "name", "language")),
              proficiency: text(read(language, "proficiency", "level", "fluency")),
            };
          })
          .filter((language) => language.name);
        if (generatedLanguages.length) {
          setLanguages(generatedLanguages);
          filledCount += generatedLanguages.length;
        }

        const generatedReferences = section("references", "professionalReferences")
          .map((value) => {
            const reference = asObject(value);
            return {
              id: crypto.randomUUID(),
              name: text(read(reference, "name", "fullName")),
              relationship: text(read(reference, "relationship", "title")),
              company: text(read(reference, "company", "organization")),
              email: text(read(reference, "email")),
              phone: text(read(reference, "phone", "phoneNumber")),
            };
          })
          .filter((reference) => reference.name);
        if (generatedReferences.length) {
          setReferences(generatedReferences);
          filledCount += generatedReferences.length;
        }

        if (filledCount === 0) {
          throw new Error("AI returned successfully but did not provide any resume details. Please add more detail to your prompt and try again.");
        }
        setShowAiModal(false);
        setAiPrompt("");
        dialog.alert({
          title: "Resume filled",
          message: "Your resume sections were generated successfully. Review and edit anything you need.",
          variant: "success",
        });
      } else {
        throw new Error(typeof result.error === "string" ? result.error : "Invalid AI response");
      }
    } catch (error) {
      console.error("Resume generation failed:", error);
      dialog.alert({
        title: "Could not generate resume",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong while generating your resume. Please try again in a moment.",
        variant: "error",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleImproveWithAI = async () => {
    const hasData =
      summary.trim() ||
      personalInfo.fullName.trim() ||
      experiences.some((exp) => exp.company.trim() || exp.position.trim() || exp.description.trim()) ||
      skills.length > 0;

    if (!hasData) {
      dialog.alert({
        title: "Add some details first",
        message: "Fill in a bit of information first so AI can polish and improve your resume.",
        variant: "warning",
      });
      return;
    }

    setIsImproving(true);
    setImproveSuccess(false);

    try {
      const prompt = `CRITICAL INSTRUCTION: The user has filled in their resume information below. Your task is to IMPROVE, POLISH, and ELEVATE all their text without changing real factual facts (keep real names, real company names, real dates).
- Rewrite professional summary to sound executive, compelling, concise, and polished.
- Rewrite each experience description to use strong action verbs, clean bullet points, and quantified achievements.
- Enhance skills list to include standard industry terminology based on their experience.
- Fix any spelling or grammar mistakes.

User's Filled Data:
${JSON.stringify({ personalInfo, summary, experiences, educations, skills, languages, references })}`;

      const response = await fetch("/api/generate-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(
          typeof result.error === "string"
            ? result.error
            : "Failed to improve resume with AI.",
        );
      }

      if (
        result.success &&
        result.data &&
        typeof result.data === "object" &&
        !Array.isArray(result.data)
      ) {
        const data = result.data;
        let improvedAny = false;
        if (data.personalInfo && typeof data.personalInfo === "object") {
          const personalInfoUpdates = Object.fromEntries(
            Object.entries(data.personalInfo).filter(
              ([, value]) => typeof value === "string" && value.trim(),
            ),
          );
          if (Object.keys(personalInfoUpdates).length > 0) {
            setPersonalInfo((prev) => ({ ...prev, ...personalInfoUpdates }));
            improvedAny = true;
          }
        }
        if (typeof data.summary === "string" && data.summary.trim()) {
          setSummary(data.summary);
          improvedAny = true;
        }
        if (Array.isArray(data.experiences) && data.experiences.length > 0) {
          setExperiences(
            data.experiences.map((value: unknown, idx: number) => {
              const exp = value && typeof value === "object" && !Array.isArray(value)
                ? value as Partial<Experience>
                : {};
              const endDate = typeof exp.endDate === "string" ? exp.endDate : "";
              return {
                ...experiences[idx],
                ...exp,
                id: experiences[idx]?.id || crypto.randomUUID(),
                endDate: endDate === "Present" ? "" : endDate,
                current: endDate === "Present" || exp.current === true,
              };
            }),
          );
          improvedAny = true;
        }
        if (Array.isArray(data.educations) && data.educations.length > 0) {
          setEducations(
            data.educations.map((value: unknown, idx: number) => {
              const edu = value && typeof value === "object" && !Array.isArray(value)
                ? value as Partial<Education>
                : {};
              return {
                ...educations[idx],
                ...edu,
                id: educations[idx]?.id || crypto.randomUUID(),
              };
            }),
          );
          improvedAny = true;
        }
        if (Array.isArray(data.skills) && data.skills.length > 0) {
          const sanitize = (n: string) => {
            if (!n) return "";
            const name = n.replace(/\r/g, "").replace(/\s+/g, " ").trim();
            return /^\++$/.test(name) ? "" : name;
          };
          const seen = new Set<string>();
          const newSkills: Skill[] = [];
          data.skills.forEach((value: unknown) => {
            const raw = typeof value === "string"
              ? value
              : value && typeof value === "object" && "name" in value && typeof value.name === "string"
                ? value.name
                : "";
            const name = sanitize(raw);
            const key = name.toLowerCase();
            if (name && !seen.has(key)) {
              seen.add(key);
              newSkills.push({ id: Date.now().toString() + Math.random().toString(), name });
            }
          });
          if (newSkills.length > 0) {
            setSkills(newSkills);
            improvedAny = true;
          }
        }

        if (!improvedAny) {
          throw new Error("The AI did not return any improved resume details. Please try again.");
        }
        setImproveSuccess(true);
        setTimeout(() => setImproveSuccess(false), 5000);
      } else {
        throw new Error(
          typeof result.error === "string"
            ? result.error
            : "The AI returned an invalid resume response.",
        );
      }
    } catch (error) {
      console.error("Improve resume failed:", error);
      dialog.alert({
        title: "Could not improve resume",
        message:
          error instanceof Error
            ? error.message
            : "We could not polish your resume right now. Please try again shortly.",
        variant: "error",
      });
    } finally {
      setIsImproving(false);
    }
  };

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 pt-20 pb-16 no-print">
        {/* Top Header Bar */}
        <div className="sticky top-20 z-40 bg-white border-b border-slate-200 shadow-xs no-print">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center justify-between gap-2 sm:gap-4">
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <button
                  type="button"
                  onClick={handleBack}
                  className="flex items-center space-x-1 text-slate-500 hover:text-slate-700 transition-colors p-1.5 hover:bg-slate-100 rounded-lg shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span className="font-medium font-poppins text-xs sm:text-base hidden xs:inline">Back</span>
                </button>
                <div className="h-5 w-px bg-slate-300 shrink-0" />
                <div className="min-w-0">
                  <h1 className="text-sm sm:text-lg font-semibold text-slate-900 font-montserrat truncate">Create Resume</h1>
                  <p className="text-[11px] sm:text-xs text-slate-500 font-poppins truncate hidden sm:block">Add your details below</p>
                </div>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                <button
                  onClick={() => setShowAiModal(true)}
                  className="flex items-center justify-center bg-[#0f172a] text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium hover:bg-slate-800 transition-all duration-200 font-poppins shadow-xs hover:shadow-md whitespace-nowrap cursor-pointer"
                >
                  <span>AI Fill</span>
                </button>
                <button
                  type="button"
                  onClick={handleImproveWithAI}
                  disabled={isImproving}
                  className="flex items-center justify-center bg-[#0f172a] text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium hover:bg-slate-800 transition-all duration-200 font-poppins shadow-xs hover:shadow-md whitespace-nowrap cursor-pointer disabled:opacity-50"
                  title="Improve & polish your entered info with AI"
                >
                  {isImproving ? (
                    <div className="flex items-center space-x-1.5">
                      <div className="animate-spin rounded-full h-3.5 w-3.5 border-b-2 border-white" />
                      <span>Improving...</span>
                    </div>
                  ) : (
                    <span>AI Improve</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Success Banner when AI Improves Data */}
        {improveSuccess && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl p-3.5 flex items-center gap-3 text-sm font-poppins shadow-xs">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>✨ Your resume details have been improved and polished by AI!</span>
            </div>
          </div>
        )}

        {/* Clean Form Container */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          {/* 1. Personal Information */}
          <div className="bg-white rounded-xl p-6 shadow-xs border border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wide font-montserrat flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-900 flex items-center justify-center text-xs font-bold">1</div>
              Personal Information
            </h3>
            <PersonalInfoSection
              personalInfo={personalInfo}
              onUpdate={(field, value) => setPersonalInfo({ ...personalInfo, [field]: value })}
            />
          </div>

          {/* 2. Profile Photo */}
          <div className="bg-white rounded-xl p-6 shadow-xs border border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wide font-montserrat flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-900 flex items-center justify-center text-xs font-bold">2</div>
              Profile Photo
            </h3>
            <ProfilePictureSection
              profile={profile}
              hasProfileSupport={templateData.hasProfile}
              onUpdate={setProfile}
            />
          </div>

          {/* 3. Professional Summary */}
          <div className="bg-white rounded-xl p-6 shadow-xs border border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wide font-montserrat flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-900 flex items-center justify-center text-xs font-bold">3</div>
              Professional Summary
            </h3>
            <SummarySection summary={summary} onUpdate={setSummary} />
          </div>

          {/* 4. Work Experience (Optional) */}
          <div className="bg-white rounded-xl p-6 shadow-xs border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wide font-montserrat flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-900 flex items-center justify-center text-xs font-bold">4</div>
                Work Experience
                <span className="text-[11px] font-normal text-slate-500 normal-case bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200">Optional</span>
              </h3>
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <span className="text-xs font-medium text-slate-600 font-poppins">Include</span>
                <input
                  type="checkbox"
                  checked={showExperience}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setShowExperience(checked);
                    if (checked && experiences.length === 0) {
                      addExperience();
                    }
                  }}
                  className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-slate-500 cursor-pointer"
                />
              </label>
            </div>
            {showExperience ? (
              <ExperienceSection
                experiences={experiences}
                onAdd={addExperience}
                onRemove={removeExperience}
                onUpdate={updateExperience}
              />
            ) : (
              <p className="text-xs text-slate-500 font-poppins italic">
                Work Experience is currently excluded. Check &quot;Include&quot; above if you wish to add work experience.
              </p>
            )}
          </div>

          {/* 5. Projects (Optional) */}
          <div className="bg-white rounded-xl p-6 shadow-xs border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wide font-montserrat flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-900 flex items-center justify-center text-xs font-bold">5</div>
                Projects
                <span className="text-[11px] font-normal text-slate-500 normal-case bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200">Optional</span>
              </h3>
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <span className="text-xs font-medium text-slate-600 font-poppins">Include</span>
                <input
                  type="checkbox"
                  checked={showProjects}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setShowProjects(checked);
                    if (checked && projects.length === 0) {
                      addProject();
                    }
                  }}
                  className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-slate-500 cursor-pointer"
                />
              </label>
            </div>
            {showProjects ? (
              <ProjectsSection
                projects={projects}
                onAdd={addProject}
                onRemove={removeProject}
                onUpdate={updateProject}
              />
            ) : (
              <p className="text-xs text-slate-500 font-poppins italic">
                Projects section is optional. Check &quot;Include&quot; above to add personal or professional projects.
              </p>
            )}
          </div>

          {/* 6. Education */}
          <div className="bg-white rounded-xl p-6 shadow-xs border border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wide font-montserrat flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-900 flex items-center justify-center text-xs font-bold">6</div>
              Education
            </h3>
            <EducationSection
              educations={educations}
              onAdd={addEducation}
              onRemove={removeEducation}
              onUpdate={updateEducation}
            />
          </div>

          {/* 7. Skills */}
          <div className="bg-white rounded-xl p-6 shadow-xs border border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wide font-montserrat flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-900 flex items-center justify-center text-xs font-bold">7</div>
              Skills
            </h3>
            <SkillsSection
              skills={skills}
              onAdd={addSkill}
              onRemove={removeSkill}
              onUpdate={updateSkill}
            />
          </div>

          {/* 8. Languages */}
          <div className="bg-white rounded-xl p-6 shadow-xs border border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wide font-montserrat flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-900 flex items-center justify-center text-xs font-bold">8</div>
              Languages
            </h3>
            <LanguagesSection
              languages={languages}
              onAdd={addLanguage}
              onRemove={removeLanguage}
              onUpdate={updateLanguage}
            />
          </div>

          {/* 9. References */}
          <div className="bg-white rounded-xl p-6 shadow-xs border border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wide font-montserrat flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-900 flex items-center justify-center text-xs font-bold">9</div>
              References
            </h3>
            <ReferencesSection
              references={references}
              onAdd={addReference}
              onRemove={removeReference}
              onUpdate={updateReference}
            />
          </div>


          {/* Single Generate Resume Button at the bottom matching site theme color #0f172a */}
          <div className="bg-white rounded-xl p-8 shadow-xs border border-slate-200 flex justify-center items-center">
            <button
              type="button"
              onClick={handleGenerateResume}
              className="w-full sm:w-[480px] bg-[#0f172a] hover:bg-slate-800 text-white py-3.5 px-8 rounded-xl font-bold font-montserrat text-lg shadow-md hover:shadow-lg transition-all duration-200 text-center cursor-pointer"
            >
              Generate Resume
            </button>
          </div>
        </div>
      </main>

      {/* AI Modal */}
      {showAiModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-slate-900 font-montserrat">
                Generate Resume with AI
              </h2>
              <button
                onClick={() => {
                  setShowAiModal(false);
                  setAiPrompt("");
                }}
                className="text-slate-500 hover:text-slate-700 text-2xl font-bold p-1 cursor-pointer"
              >
                ×
              </button>
            </div>
            <p className="text-slate-600 mb-4 font-poppins">
              Describe your professional background, experience, education, projects, skills, languages, and any references. Our AI will fill in the matching resume fields.
            </p>
            <button
              type="button"
              onClick={() => setAiPrompt(SAMPLE_AI_PROMPT)}
              className="mb-3 text-sm text-slate-700 hover:text-slate-900 font-medium font-poppins underline underline-offset-2 cursor-pointer"
            >
              Use sample prompt (marketing manager example)
            </button>
            <textarea
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="Describe your name, contact info, work history, education, projects, skills, languages, and career goals..."
              rows={8}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent font-poppins resize-none mb-4 text-slate-900 placeholder:text-slate-400"
            />
            <div className="flex items-center space-x-4">
              <button
                onClick={handleGenerateWithAI}
                disabled={isGenerating || !aiPrompt.trim()}
                className="flex-1 flex items-center justify-center space-x-2 bg-slate-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-slate-800 transition-all duration-200 font-montserrat shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Generating...</span>
                  </>
                ) : (
                  <span>Fill with AI</span>
                )}
              </button>
              <button
                onClick={() => {
                  setShowAiModal(false);
                  setAiPrompt("");
                }}
                className="px-6 py-3 bg-slate-200 text-slate-700 rounded-lg font-medium hover:bg-slate-300 transition-colors font-poppins cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

export default function ResumeBuilderPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white pt-24 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900 mx-auto mb-4"></div>
            <p className="text-slate-600 font-poppins">Loading...</p>
          </div>
        </div>
      }
    >
      <ResumeBuilderFormContent />
    </Suspense>
  );
}

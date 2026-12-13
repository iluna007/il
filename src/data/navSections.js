import { cvData } from "./cvData";

export const navSectionConfig = [
  { id: "intro", labelKey: "intro", num: "01" },
  { id: "education", labelKey: "education", num: "02" },
  { id: "certifications", labelKey: "certifications", num: "03" },
  { id: "academic", labelKey: "academicExp", num: "04" },
  { id: "publications", labelKey: "publications", num: "05" },
  { id: "conferences", labelKey: "conferences", num: "06" },
  { id: "platforms", labelKey: "platforms", num: "07" },
  { id: "social", labelKey: "social", num: "08" },
  { id: "exhibitions", labelKey: "exhibitions", num: "09" },
  { id: "awards", labelKey: "awards", num: "10" },
  { id: "professional", labelKey: "professional", num: "11" },
  { id: "communities", labelKey: "communities", num: "12" },
  { id: "skills", labelKey: "skills", num: "13" },
];

export function getNavSections(lang) {
  const { sections } = cvData[lang];
  return navSectionConfig.map(({ id, labelKey, num }) => ({
    id,
    num,
    label: sections[labelKey],
  }));
}

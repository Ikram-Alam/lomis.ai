export const employmentTypes = ["Full-time", "Part-time", "Contract", "Internship"] as const;

export type EmploymentType = (typeof employmentTypes)[number];

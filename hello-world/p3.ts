type Student = {
  name: string;
  marks: number[];
  guardian?: { name: string; phone?: string };
};

function getAverage(student: Student): number | null {
  if (student.marks.length === 0) return null;
  let total = 0;
  for (const mark of student.marks) total += mark;
  return total / student.marks.length;
}

function report(student: Student | null | undefined): string {
  const name = student?.name ?? "Unknown";
  const avg = student ? getAverage(student) : null;
  const phone = student?.guardian?.phone ?? "no phone";
  return `${name}: ${avg ?? "no marks"} (guardian: ${phone})`;
}

const students: Student[] = [
  { name: "Rahim", marks: [80, 90, 70], guardian: { name: "Karim", phone: "01700000000" } },
  { name: "Ayesha", marks: [], guardian: { name: "Salma" } },
];

console.log(report(students[0]));
console.log(report(students[1]));
console.log(report(students[2]));
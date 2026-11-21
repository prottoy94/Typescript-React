/*
  Problem 3: Student report
  (nullable types, optional chaining, ??)

  Create a type `Student` with:
    - name:     string
    - marks:    an array of numbers
    - guardian: optional, an object with name (string)
                and phone (optional string)

  Write two functions:
    1. getAverage(student): returns the average mark,
       or null if there are no marks.
    2. report(student): accepts a Student, null or undefined, and returns
       a string like "Rahim: 80 (guardian: 01700000000)".
       Fallbacks: "Unknown" for a missing name, "no marks" for a missing
       average, "no phone" for a missing phone.

  Test it with:
    - a student who has everything
    - a student with no marks and no guardian phone
    - a student that doesn't exist (students[2])

  Expected output:
    Rahim: 80 (guardian: 01700000000)
    Ayesha: no marks (guardian: no phone)
    Unknown: no marks (guardian: no phone)
*/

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
console.log(report(students[2]));   // doesn't exist -> undefined

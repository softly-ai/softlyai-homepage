import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function isProduction() {
  return process.env.NODE_ENV === "production";
}

const defaultCoworkers = [
  "Sungjoon Park",
  "Jihyung Moon",
  "Dong-Ho Lee",
  "Kyumin Park",
];

export default function concatNames(
  authors: string[],
  coworkers: string[] = defaultCoworkers,
) {
  // Convert the coworkers array to a Set for efficient membership checking
  const coworkerSet = new Set(coworkers);

  // Use map() and join() to concatenate the names into a comma-separated string
  const namesArr = authors.map((name) => {
    // Check if the current name is a coworker
    const isCoworker = coworkerSet.has(name.replace("*", ""));

    // Use a ternary operator to conditionally wrap the name in a span
    return isCoworker ? `<span class="author">${name}</span>` : name;
  });

  // Return the final HTML string
  return namesArr;
}

export function objToQueryString(obj: { [key: string]: string }): string {
  const qsItems = [];

  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      qsItems.push(
        encodeURIComponent(key) + "=" + encodeURIComponent(obj[key]),
      );
    }
  }
  return "?" + qsItems.join("&");
}

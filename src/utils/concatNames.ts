const defaultCoworkers = ["Sungjoon Park", "Jihyung Moon", "Dong-Ho Lee", "Kyumin Park", "Gyu Tae Kim"];

export default function concatNames(authors: string[], coworkers: string[] = defaultCoworkers) {
  // Convert the coworkers array to a Set for efficient membership checking
  const coworkerSet = new Set(coworkers);

  // Use map() and join() to concatenate the names into a comma-separated string
  const namesArr = authors.map((name) => {
    // Check if the current name is a coworker
    const isCoworker = coworkerSet.has(name.replace("*", ""));

    // Use a ternary operator to conditionally wrap the name in a span
    return isCoworker ? `<span class="text-[#E0E0E0] font-bold">${name}</span>` : name;
  });

  // Return the final HTML string
  return namesArr;
}

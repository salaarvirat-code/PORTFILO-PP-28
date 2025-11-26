const user = {
  name: "Santa",
  age: 21,
  skills: ["HTML","CSS","JS"]
};

document.getElementById("single").innerText = JSON.stringify(user, null, 2);

user.email = "santa@gmail.com"
user.age = 22;                           
delete user.skills;                      

document.getElementById("modify").innerText = 
  "After modifications:\n" + JSON.stringify(user, null, 2);


const students = [
  { name: "Arun", mark: 56 },
  { name: "Priya", mark: 98 },
  { name: "Ravi", mark: 44 },
  { name: "Kumar", mark: 78 },
  { name: "Meena", mark: 99 }
];

document.getElementById("students").innerText = "Students:\n" + JSON.stringify(students, null, 2);

    const highest = (arr) => arr.reduce((a,b) => (a.mark > b.mark ? a : b));
    const lowest  = (arr) => arr.reduce((a,b) => (a.mark < b.mark ? a : b));
    const average = (arr) => (arr.reduce((s, it) => s + it.mark, 0) / arr.length).toFixed(2);

    document.getElementById("runReport").addEventListener("click", () => {
      const hi = highest(students);
      const lo = lowest(students);
      const avg = average(students);

      const out = {
        highestStudent: hi,
        lowestStudent: lo,
        averageMark: Number(avg)
      };

      document.getElementById("report").innerText = JSON.stringify(out, null, 2);
      console.log("Student Report:", out);
    });

    console.log("Object keys:", Object.keys(user));
    console.log("Object values:", Object.values(user));
    console.log("Object entries:", Object.entries(user));


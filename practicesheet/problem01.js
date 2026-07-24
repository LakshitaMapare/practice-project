let Name="Lakshita";
age= 28;
language= "javascript";
employementStatus =true;
experience= 5;

const skills = [
    "JavaScript",
    "HTML",
    "CSS",
    "React",
    "Node.js"
  ];

console.log (`Hi My Name is ${Name}. I am ${age} years old. I am currently ${employementStatus? "employed" : "not employed"}. I have a knowledge of total ${skills.length}technical skills: ${skills.join(", ")}., My primary technical language is ${language}. I carry overall experience of ${experience}`);
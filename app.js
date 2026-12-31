const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));


const students = [
    {
        id: 1,
        name: "Rahul Sharma",
        course: "MERN Stack",
        age: 22,
        feesPaid: true,
        marks: 85
    },
    {
        id: 2,
        name: "Priya Verma",
        course: "UI/UX Design",
        age: 21,
        feesPaid: false,
        marks: 45
    },
    {
        id: 3,
        name: "Aman Gupta",
        course: "MERN Stack",
        age: 24,
        feesPaid: true,
        marks: 32
    },
    {
      id:4,
      name:"agrim singh",
      course:"quant trading",
      age:19,
      feesPaid:false,
      marks :99,
    }
    ,
    {
      id:5,
      name:"nitin guu fahh",
      course:"quant research",
      age:19,
      feesPaid:true,
      marks :99,
    }
    ,
    {
      id:6,
      name:"sahishnu",
      course:"html",
      age:19,
      feesPaid:true,
      marks :99,
    }
];
app.get("/students", (req, res) => {
  res.render("students", { students: students });
});

app.get("/students/:id", (req, res) => {
  const studentId = Number(req.params.id);
  const student = students.find((item) => item.id === studentId);

  if (student === undefined) {
    res.status(404).render("not-found", {
      message: "We could not find that student."
    });
  } else {
    res.render("student-details", { student: student });
  }
});

app.listen(3020, () => {
  console.log("Server is running ");
});


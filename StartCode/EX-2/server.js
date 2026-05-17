// server.js
import express from ('express');
import courses from "./course.js";
const app = express();
const PORT = 3000;

// Route: GET /departments/:dept/courses
app.get('/departments/:dept/courses', (req, res) => {
    const { dept } = req.params;
    const { level, minCredits, maxCredits, semester, instructor } = req.query;
    // Implementing the filter logic
    let filterCourses = courses.filter(course => course.department.toLocaleLowerCase() === dept.toLocaleLowerCase());
    // Hint: Use the filter method to filter the courses array based on the provided criteria

    if (level) {
        results = results.filter(c => c.level === level);
    }
    if (minCredits) {
        results = results.filter(c => c.credits >= parseInt(minCredits));
    }
    if (maxCredits) {
        results = results.filter(c => c.credits <= parseInt(maxCredits));
    }
    if (semester) {
        results = results.filter(c => c.semester === semester);
    }
    if (instructor) {
        results = results.filter(c => c.instructor.toLowerCase().includes(instructor.toLowerCase()));
    }
    res.json({
        results: results,
        meta: {
            total: results.length
        }
    });

});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

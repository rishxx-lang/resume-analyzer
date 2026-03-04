function analyzeResume() {
    const input = document.getElementById("resumeInput").value.toLowerCase();
    const resultDiv = document.getElementById("result");

    if (input.trim() === "") {
        resultDiv.innerHTML = "Please paste resume content.";
        return;
    }

    const importantSkills = [
        "java", "python", "javascript", "html", "css",
        "react", "node", "machine learning", "data structures",
        "git", "github", "sql", "api"
    ];

    let detected = [];
    let missing = [];

    importantSkills.forEach(skill => {
        if (input.includes(skill)) {
            detected.push(skill);
        } else {
            missing.push(skill);
        }
    });

    let score = Math.round((detected.length / importantSkills.length) * 100);

    resultDiv.innerHTML = `
        <h3>📊 Resume Strength: ${score}%</h3>
        <p><strong> Skills Detected:</strong> ${detected.join(", ") || "None"}</p>
        <p><strong>Missing Important Skills:</strong> ${missing.slice(0,5).join(", ")}</p>
        <p><strong> Suggestion:</strong> Add more relevant technical skills and measurable achievements.</p>
    `;
}
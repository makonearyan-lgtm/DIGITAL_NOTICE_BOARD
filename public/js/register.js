
const registrationForm = document.getElementById("regForm");

registrationForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const formData = new FormData(registrationForm);
    const studentData = Object.fromEntries(formData.entries());

    // Basic validation
    if (
        !studentData.name ||
        !studentData.email ||
        !studentData.mobile ||
        !studentData.rollno ||
        !studentData.department ||
        !studentData.year ||
        !studentData.password
    ) {
        alert("Please fill in all required fields.");
        return;
    }

    if (!/^[0-9]{10}$/.test(studentData.mobile)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    if (studentData.password.length < 8) {
        alert("Password must contain at least 8 characters.");
        return;
    }

    try {
        const response = await fetch("/api/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(studentData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Registration failed.");
        }

        alert("Registration successful!");

        registrationForm.reset();

        window.location.href = "Login_Final.html";

    } catch (error) {
        alert(error.message);
    }
});

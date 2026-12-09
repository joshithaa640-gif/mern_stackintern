import { useState } from "react";
import { registerStudent } from "../services/StudentApi";

function Register() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        department: "",
        age: "",
        password: ""
    });

    // Handle input changes
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await registerStudent(form);

            console.log("Registration Response:", response);

            alert("Student registered successfully!");

            // Clear form after successful registration
            setForm({
                name: "",
                email: "",
                department: "",
                age: "",
                password: ""
            });

        } catch (error) {

            console.log("Registration Error:", error);
            console.log("Backend Response:", error.response?.data);

            alert(
                error.response?.data?.message ||
                "Registration failed. Check console and backend terminal."
            );
        }
    };

    return (
        <div>
            <h1>Student Registration</h1>

            <form onSubmit={handleSubmit}>

                <input
                    name="name"
                    placeholder="Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <input
                    name="department"
                    placeholder="Department"
                    value={form.department}
                    onChange={handleChange}
                    required
                />

                <input
                    name="age"
                    type="number"
                    placeholder="Age"
                    value={form.age}
                    onChange={handleChange}
                    required
                />

                <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Register
                </button>

            </form>
        </div>
    );
}

export default Register;
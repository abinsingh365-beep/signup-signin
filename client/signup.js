async function signup(event) {
    // event.preventDefault();
    // console.log("reached here...");

    const name = document.getElementById("name").value;
    console.log("name", name);

    const email = document.getElementById("email").value;
    console.log("email", email);

    const password = document.getElementById("pass").value;
    console.log("password", password);

    const json_data = JSON.stringify({ name, email, password });
    console.log("json_data", json_data);

    try {
        let response = await fetch("/api/auth/sign-up", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: json_data
        });

        console.log("status:", response.status);

        const data = await response.json();
        console.log("response data:", data);

    } catch (err) {
        console.log("error while fetching:", err);
    }
}
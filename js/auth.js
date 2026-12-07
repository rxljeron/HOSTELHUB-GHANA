// HOSTELHUB GHANA - USER AUTHENTICATION

document.addEventListener("DOMContentLoaded", function () {

    const client = window.supabaseClient;

    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    // STUDENT REGISTRATION

    if (signupForm) {
        signupForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            const fullName = document.getElementById("signupName").value.trim();
            const email = document.getElementById("signupEmail").value.trim();
            const password = document.getElementById("signupPassword").value;
            const confirmPassword = document.getElementById("confirmPassword").value;

            if (password !== confirmPassword) {
                alert("Your passwords do not match.");
                return;
            }

            if (password.length < 6) {
                alert("Your password must contain at least 6 characters.");
                return;
            }

            const { data, error } = await client.auth.signUp({

                email: email,
                password: password,

                options: {
                    data: {
                        full_name: fullName
                    }
                }

            });

            if (error) {
                alert(error.message);
                return;
            }

            if (data.session) {
                alert("Account created successfully! Welcome to HostelHub Ghana.");
                window.location.href = "index.html";
            } else {
                alert("Account created! Please check your email to confirm your account before signing in.");
            }

            signupForm.reset();

        });
    }

    // STUDENT LOGIN

    if (loginForm) {
        loginForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            const email = document.getElementById("loginEmail").value.trim();
            const password = document.getElementById("loginPassword").value;

            const { data, error } = await client.auth.signInWithPassword({

                email: email,
                password: password

            });

            if (error) {
                alert(error.message);
                return;
            }

            alert("Login successful! Welcome back.");

            window.location.href = "index.html";

        });
    }

});
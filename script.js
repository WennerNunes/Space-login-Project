
const loginContainer = document.getElementById('login');
const signupContainer = document.getElementById('signup');
const dashboard = document.getElementById('dashboard');

const loginForm = loginContainer.querySelector('form');
const signupForm = signupContainer.querySelector('form');

const goToSignup = document.getElementById('go-to-signup');
const backToLogin = document.getElementById('back-to-login');
const logoutBtn = document.getElementById('logout-btn');

function setupPasswordToggle(inputId, toggleId) {
    const input = document.getElementById(inputId);
    const toggle = document.getElementById(toggleId);

    if (!input || !toggle) return; 

    toggle.addEventListener("click", () => {
        const type = input.getAttribute("type") === "password" ? "text" : "password";
        input.setAttribute("type", type);

        if (type === "password") {
            toggle.src = "https://img.icons8.com/ios/50/visible--v1.png";
        } else {
            toggle.src = "https://img.icons8.com/ios/50/invisible--v1.png";
        }
    });
}


setupPasswordToggle("login-password", "toggleLoginPassword");
setupPasswordToggle("signup-password", "toggleSignupPassword");


loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    loginContainer.style.opacity = 0;
    setTimeout(() => {
        loginContainer.style.display = 'none';
        dashboard.style.display = 'block';
        dashboard.style.opacity = 0;
        setTimeout(() => {
            dashboard.style.opacity = 1;
        }, 50);
    }, 500);
});


signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    signupContainer.style.opacity = 0;
    setTimeout(() => {
        signupContainer.style.display = 'none';
        dashboard.style.display = 'block';
        dashboard.style.opacity = 0;
        setTimeout(() => {
            dashboard.style.opacity = 1;
        }, 50);
    }, 500);
});


goToSignup.addEventListener('click', (e) => {
    e.preventDefault();
    loginContainer.style.opacity = 0;
    setTimeout(() => {
        loginContainer.style.display = 'none';
        signupContainer.style.display = 'block';
        signupContainer.style.opacity = 0;
        setTimeout(() => {
            signupContainer.style.opacity = 1;
        }, 50);
    }, 500);
});


backToLogin.addEventListener('click', (e) => {
    e.preventDefault();
    signupContainer.style.opacity = 0;
    setTimeout(() => {
        signupContainer.style.display = 'none';
        loginContainer.style.display = 'block';
        loginContainer.style.opacity = 0;
        setTimeout(() => {
            loginContainer.style.opacity = 1;
        }, 50);
    }, 500);
});

logoutBtn.addEventListener('click', () => {
    dashboard.style.opacity = 0;
    setTimeout(() => {
        dashboard.style.display = 'none';
        loginContainer.style.display = 'block';
        loginContainer.style.opacity = 0;
        setTimeout(() => {
            loginContainer.style.opacity = 1;
        }, 50);
    }, 500);
});

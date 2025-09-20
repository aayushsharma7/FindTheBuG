function validatePassword() {
    const passwordInput = document.getElementById("password");
    const errorMessage = document.getElementById("errorMessage");
    const correctPassword = "acmisbest"; 

    if (passwordInput.value === correctPassword) {
        
        window.location.href = "dashboard.html"; 
        return false; 
    } else {
        errorMessage.style.visibility = "visible";
        passwordInput.value = ""; 
        return false; 
    }
}
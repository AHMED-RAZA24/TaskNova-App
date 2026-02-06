import { auth } from '../../firebase/config.js'; 
import { sendPasswordResetEmail } from "";

const forgetForm = document.getElementById('forget-form');

forgetForm.addEventListener('submit', async (e) => { 
    e.preventDefault(); 
        const email = document.getElementById('forget-email').value; 
        
    try { 
        await sendPasswordResetEmail(auth, email); 
        
        alert("Reset link sent! Please check your email inbox.");
         window.location.href = "../login/login.html"; 
    } catch (error) { 
        alert("Error: " + error.message); 
    } 
});
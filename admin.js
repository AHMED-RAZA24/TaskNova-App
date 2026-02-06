import { db } from '../../firebase/config.js';

import { collection, getDocs } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-firestore.js";

const totalUsersDisplay = document.getElementById('total-users');
const totalTasksDisplay = document.getElementById('total-tasks-all');

async function fetchGlobalStats() {
    try {
        const usersSnapshot = await getDocs(collection(db, "users"));
        totalUsersDisplay.innerText = usersSnapshot.size;

        const tasksSnapshot = await getDocs(collection(db, "tasks"));
        totalTasksDisplay.innerText = tasksSnapshot.size;

    } catch (error) {
        console.error("Error fetching stats:", error);
        totalUsersDisplay.innerText = "Error";
        totalTasksDisplay.innerText = "Error";
    }
}

fetchGlobalStats();
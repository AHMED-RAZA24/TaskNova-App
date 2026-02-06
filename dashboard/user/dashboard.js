import { auth, db } from '../../firebase/config.js';
import { onAuthStateChanged, signOut } from "";
import { collection, addDoc, query, where, onSnapshot, doc, deleteDoc, getDoc } from "";

const taskModal = document.getElementById('task-modal');
const addTaskBtn = document.getElementById('add-task-btn');
const closeModal = document.querySelector('.close-modal');
const taskForm = document.getElementById('task-form');
const tasksContainer = document.getElementById('tasks-container');

onAuthStateChanged(auth, async (user) => {
    if (user) {
        document.getElementById('user-display-name').innerText = user.email.split('@')[0];
        loadTasks(user.uid);
    } else {
        window.location.href = "../../auth/login/login.html";
    }
});

addTaskBtn.onclick = () => taskModal.style.display = "block";
closeModal.onclick = () => taskModal.style.display = "none";

taskForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    await addDoc(collection(db, "tasks"), {
        uid: auth.currentUser.uid,
        title: document.getElementById('task-title').value,
        category: document.getElementById('task-category').value,
        createdAt: new Date()
    });
    taskForm.reset();
    taskModal.style.display = "none";
});

function loadTasks(uid) {
    const q = query(collection(db, "tasks"), where("uid", "==", uid));
    onSnapshot(q, (snapshot) => {
        tasksContainer.innerHTML = "";
        snapshot.forEach((taskDoc) => {
            const task = taskDoc.data();
            tasksContainer.innerHTML += `<div class="task-card">
                <h4>${task.title}</h4>
                <p>${task.category}</p>
                <button onclick="deleteTask('${taskDoc.id}')">🗑️</button>
            </div>`;
        });
    });
}

window.deleteTask = async (id) => {
    await deleteDoc(doc(db, "tasks", id));
};

document.getElementById('logout-btn').onclick = () => signOut(auth);
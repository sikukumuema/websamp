// --------------------- Users ---------------------
if(!localStorage.getItem('users')){
    localStorage.setItem('users', JSON.stringify([{username:'admin', password:'admin123'}]));
}

function registerUser(username, password){
    let users = JSON.parse(localStorage.getItem('users'));
    if(users.some(u => u.username === username)){
        alert("Username already exists!");
        return false;
    }
    users.push({username, password});
    localStorage.setItem('users', JSON.stringify(users));
    return true;
}

function loginUser(username, password){
    let users = JSON.parse(localStorage.getItem('users'));
    if(users.some(u => u.username === username && u.password === password)){
        localStorage.setItem('currentUser', username);
        return true;
    }
    return false;
}

function showForgotPassword() {
  document.getElementById("forgotSection").style.display = "block";
}
// --------------------- Visitors ---------------------
if(!localStorage.getItem('visitors')){
    localStorage.setItem('visitors', JSON.stringify([]));
}

function addVisitor(visitor){
    let visitors = JSON.parse(localStorage.getItem('visitors'));
    visitor.checkin = new Date().toLocaleString();
    visitor.checkout = '';
    visitors.push(visitor);
    localStorage.setItem('visitors', JSON.stringify(visitors));
}

function checkoutVisitor(name){
    let visitors = JSON.parse(localStorage.getItem('visitors'));
    visitors = visitors.map(v=>{
        if(v.name === name && !v.checkout){
            v.checkout = new Date().toLocaleString();
        }
        return v;
    });
    localStorage.setItem('visitors', JSON.stringify(visitors));
}

function getVisitors(filter=''){
    let visitors = JSON.parse(localStorage.getItem('visitors'));
    if(filter) visitors = visitors.filter(v => v.name.includes(filter) || v.phone.includes(filter));
    return visitors;
}

// --------------------- Page Scripts ---------------------

document.addEventListener('DOMContentLoaded',()=>{
    // Home page user
    let currentUser = localStorage.getItem('currentUser');
    if(document.getElementById('currentUser')){
        document.getElementById('currentUser').innerText = currentUser || '';
    }
    if(document.getElementById('logoutBtn')){
        document.getElementById('logoutBtn').addEventListener('click', ()=>{
            localStorage.removeItem('currentUser');
            window.location.href = 'index.html';
        });
    }
    // delete visitor
    function deleteVisitor(index){
    let visitors = JSON.parse(localStorage.getItem('visitors'));

    if(confirm("Are you sure you want to delete this visitor?")){
        visitors.splice(index, 1);
        localStorage.setItem('visitors', JSON.stringify(visitors));
        renderTable();
    }
}
// edit visitor
function editVisitor(index){
    let visitors = JSON.parse(localStorage.getItem('visitors'));
    let v = visitors[index];

    let newName = prompt("Edit Name:", v.name);
    let newPhone = prompt("Edit Phone:", v.phone);

    if(newName && newPhone){
        v.name = newName;
        v.phone = newPhone;

        localStorage.setItem('visitors', JSON.stringify(visitors));
        renderTable();
    }
}
    // calculate duration
    function calculateDuration(checkin, checkout){
    if(!checkout) return "-";

    let start = new Date(checkin);
    let end = new Date(checkout);

    let diff = Math.floor((end - start) / 1000); // seconds

    let mins = Math.floor(diff / 60);
    let hrs = Math.floor(mins / 60);

    mins = mins % 60;

    return `${hrs}h ${mins}m`;
}
    // Login page
    if(document.getElementById('loginForm')){
        document.getElementById('loginForm').addEventListener('submit', e=>{
            e.preventDefault();
            let username = document.getElementById('username').value;
            let password = document.getElementById('password').value;
            if(loginUser(username,password)){
                window.location.href='home.html';
            }else{
                alert("Invalid login!");
            }
        });
    }

    // Register page
    if(document.getElementById('registerForm')){
        document.getElementById('registerForm').addEventListener('submit', e=>{
            e.preventDefault();
            let username = document.getElementById('regUsername').value;
            let password = document.getElementById('regPassword').value;
            if(registerUser(username,password)){
                alert("Registered successfully!");
                window.location.href='index.html';
            }
        });
    }

    // Check-in page
    if(document.getElementById('checkinForm')){
        document.getElementById('checkinForm').addEventListener('submit', e=>{
            e.preventDefault();
            let visitor = {
                name: document.getElementById('name').value,
                phone: document.getElementById('phone').value,
                organization: document.getElementById('ID').value,
                person_to_visit: document.getElementById('person to visit').value,
                purpose: document.getElementById('purpose').value,
                transport: document.getElementById('transport').value
            };
            addVisitor(visitor);
            alert("Visitor Checked In!");
            document.getElementById('checkinForm').reset();
        });
    }

    // Check-out page
    if(document.getElementById('checkoutForm')){
        let select = document.getElementById('visitorSelect');
        let visitors = getVisitors().filter(v=>!v.checkout);
        visitors.forEach(v=>{
            let opt = document.createElement('option');
            opt.value = v.name;
            opt.innerText = `${v.name} (${v.phone})`;
            select.appendChild(opt);
        });
        document.getElementById('checkoutForm').addEventListener('submit', e=>{
            e.preventDefault();
            checkoutVisitor(select.value);
            alert("Visitor Checked Out!");
            location.reload();
        });
    }

    // Dashboard page
    if(document.getElementById('visitorTable')){
        let table = document.getElementById('visitorTable');
        function renderTable(filter=''){
            table.innerHTML='';
            let visitors = getVisitors(filter);
            visitors.forEach(v=>{
                let row = `<tr>
                  <th>${v.name}</th>
                  <th>${v.phone}</th>
                  <th>${v.organization}</th>
                  <th>${v.person_to_visit}</th>
                  <th>${v.purpose}</th>
                  <th>${v.transport}</th>
                  <th>${v.checkin}</th>
                  <th>${v.checkout}</th>
                  <th>${calculateDuration(v.checkin, v.checkout)}</th>
                  <th>Actions</th>
                </tr>`;
                    
                table.innerHTML += row;
            });
        }
        renderTable();
        if(document.getElementById('searchInput')){
            document.getElementById('searchInput').addEventListener('input', e=>{
                renderTable(e.target.value);
            });
        }
    }
});
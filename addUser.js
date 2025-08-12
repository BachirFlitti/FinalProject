let users=[];
function addUser(userObj){
    users.push({
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        role: document.getElementById("role").value,
    });
}
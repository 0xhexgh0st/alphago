let projectCount = 3;

function addProject(){
    projectCount++;
    document.getElementById("projects").innerText = projectCount;
    alert("Project Added!");
}
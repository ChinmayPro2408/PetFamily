
function searchPet()
{
    let search = document.getElementById("search").value.toLowerCase();
    let pets = document.querySelectorAll(".petCard");

    pets.forEach(function(pet)
    {
        let details = pet.querySelector("#tag").textContent.toLowerCase();
        if(details.includes(search))
        {
            pet.style.display = "block";
        }
        else
        {
            pet.style.display = "none";
        }
    });
}


function showAlert()
{
    alert("Family profile saved Successfully!");
}
function showAlert1() {
    alert("Logged in Successfully!");
    window.location.href = "index.html";
}

function showAlert2() {
    alert("Registered Successfully!" );
    window.location.href ="login.html";
}
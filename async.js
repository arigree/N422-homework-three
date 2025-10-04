async function fetchDogs(){
    try{
        const response = await fetch("https://dog.ceo/api/breeds/image/random/20");

        if(!response.ok){
            throw new Error("Failed to load photos");
        }
        const data = await response.json();
        return data.message;
    }catch(error){
        console.error(error.message);
        throw error;
    }
}

async function displayDogs(){
    
        const dogsContainer = document.getElementById("dogs");
        const errorContainer= document.getElementById("error");
        try{
            const dogs = await fetchDogs();
            dogsContainer.innerHTML = "";
            errorContainer.textContent = "";
            dogs.forEach(dogUrl => {
                const img = document.createElement("img");
                img.src = dogUrl;
                img.alt = "Random dog photo";
                dogsContainer.appendChild(img);
            });
        }catch (error){
            errorContainer.textContent = error.message
        }
    
}

displayDogs();
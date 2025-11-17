// --- 1. SELECT OUR ELEMENTS ---

//  The "Builder" section
const nameInput = document.getElementById("name-input");
const styleSelect = document.getElementById("style-select");
const generateBtn = document.getElementById("generate-btn");
const previewAvatar = document.getElementById("preview-avatar");
const saveBtn = document.getElementById("save-btn");

//  The "Gallery" section
const galleryContainer = document.getElementById("gallery-container");

//database to store avatars
let savedAvatars = []; //array to store the avatars

//creating the function to get the avatars
function fetchingAvatars() {
  const name = nameInput.value;
  const style = styleSelect.value;
  if (name === "" || style === "") {
    //validation to check if the inputs are filled
    previewAvatar.textContent = "please enter a name and a style";
    return;
  }
  const apiUrl = `https://api.dicebear.com/8.x/${style}/svg?seed=${name}`;
  previewAvatar.innerHTML = `<img src="${apiUrl}" alt="Avatar Preview" />`;
}

//connecting the function to the button
generateBtn.addEventListener("click", fetchingAvatars);

//function to save the avatar
function saveAvatar() {
  const name = nameInput.value;
  const style = styleSelect.value;

  if (name === "" || style === "") {
    alert("Please generate an avatar before saving.");
    return;
  }

  const imageUrl = `https://api.dicebear.com/8.x/${style}/svg?seed=${name}`;

  //building the avatar object
  const newAvatar = {
    id: Date.now(), //unique id based on timestamp
    name: name,
    style: style,
    imageUrl: imageUrl,
  };

  //saving the avatar object to the array
  savedAvatars.push(newAvatar);
  alert("Avatar saved!");
  localStorage.setItem("avatars", JSON.stringify(savedAvatars));
  console.log(savedAvatars);
  renderGallery();
}

//connecting the save function to the button
saveBtn.addEventListener("click", saveAvatar);

//showing all the saved avatars in your array to your page
function renderGallery() {
  galleryContainer.textContent = ""; //clearing the container first to prevent duplicates
  savedAvatars.forEach((avatar) => {
    const card = document.createElement("div");
    card.className = "avatar-card"; //adding the .avatar-card class for styling to the div
    const img = document.createElement("img");
    img.src = avatar.imageUrl;
    img.alt = `Avatar Of ${avatar.name}`;

    const h3 = document.createElement("h3");
    h3.textContent = avatar.name;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.dataset.id = avatar.id;//

    card.appendChild(img);
    card.appendChild(h3);
    card.appendChild(deleteBtn);
    galleryContainer.appendChild(card);
  });
}
//initial render of the gallery on page load
//initial render of the gallery on page load

const loadAvatars = JSON.parse(localStorage.getItem("avatars")) || []; //loading avatars from local storage
savedAvatars = loadAvatars; //this assigns the loaded avatars as the savedAvatars array
renderGallery();

//this function handles all
function handleDelete(event) {
  if (event.target.classList.contains("delete-btn")) {
    //checking if the clicked element is a delete button
    const idToDelete = Number(event.target.dataset.id); //getting the id of the avatar to delete
    savedAvatars = savedAvatars.filter(function (avatar) {
      //filtering the avatars array to remove the one with the matching id
      return avatar.id !== idToDelete; //keeping only the avatars that do not match the id to delete
    });
    localStorage.setItem("avatars", JSON.stringify(savedAvatars)); //updating local storage
    renderGallery(); //re-rendering the gallery to reflect the changes
  }
}
//adding event listener to the gallery container for delete button clicks
galleryContainer.addEventListener("click", handleDelete); //adding event listener to the gallery container for delete button clicks
  


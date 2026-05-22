let editMode = false;

let data = JSON.parse(localStorage.getItem("cm206")) || {
  members: [
    {name:"Tiyak"},
    {name:"Thira"},
    {name:"Tipa"},
    {name:"Mamat"},
    {name:"Caca"},
    {name:"Ael"}
  ],
  memories: [],
  notes: [],
  thankyou: "thank you guys",
  ending: "one day we’ll leave CM 206, but CM 206 will stay in us."
};

// typing intro
let i = 0;
let text = "welcome to CM 206";

function type() {
  if (i < text.length) {
    document.querySelector(".typing").innerHTML += text[i];
    i++;
    setTimeout(type, 80);
  }
}
type();

// masuk room
function enterRoom() {
  document.getElementById("intro").style.display = "none";
  document.getElementById("app").classList.remove("hidden");
  render();
}

// save localStorage
function save() {
  localStorage.setItem("cm206", JSON.stringify(data));
}

// edit mode
function toggleEdit() {
  editMode = !editMode;
  alert(editMode ? "Edit Mode ON" : "Edit Mode OFF");
}

// MEMBERS
function renderMembers() {
  let el = document.getElementById("members");
  el.innerHTML = "<h3>Members</h3>";

  data.members.forEach((m, i) => {
    el.innerHTML += `
      <div class="member">
        <input value="${m.name}" onchange="editMember(${i}, this.value)">
      </div>
    `;
  });
}

function editMember(i, val) {
  data.members[i].name = val;
  save();
}

// MEMORY
function addMemory() {
  let file = document.getElementById("uploadMemory").files[0];
  let text = document.getElementById("memoryText").value;

  let reader = new FileReader();
  reader.onload = function(e) {
    data.memories.push({img: e.target.result, text});
    save();
    renderMemories();
  }
  reader.readAsDataURL(file);
}

function renderMemories() {
  let el = document.getElementById("memories");
  el.innerHTML = "";

  data.memories.forEach(m => {
    el.innerHTML += `
      <div>
        <img src="${m.img}">
        <p>${m.text}</p>
      </div>
    `;
  });
}

// NOTES
function addNote() {
  let val = document.getElementById("noteText").value;
  data.notes.push(val);
  save();
  renderNotes();
}

function renderNotes() {
  let el = document.getElementById("noteList");
  el.innerHTML = "";

  data.notes.forEach(n => {
    el.innerHTML += `<div class="note">${n}</div>`;
  });
}

// THANK YOU
function renderFinal() {
  document.getElementById("thankText").innerText = data.thankyou;
  document.getElementById("endingText").innerText = data.ending;
}

// render semua
function render() {
  renderMembers();
  renderMemories();
  renderNotes();
  renderFinal();
}
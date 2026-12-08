const obj1 = {
  itemName: "Palak Panner",
  itemUrl: "palak.png",
  itemRating: "4.5",
};

const obj2 = {
  itemName: "Chole Sabsi",
  itemUrl: "chole.png",
  itemRating: "3.5",
};

const obj3 = {
  itemName: "Dal Tadka",
  itemUrl: "dal.png",
  itemRating: "4.2",
};

const obj4 = {
  itemName: "Alo Sabsi",
  itemUrl: "alo.png",
  itemRating: "4.8",
};

const items = [obj1, obj2, obj3, obj4];

const cards = document.getElementById("cards");
let inner = "";

for (let i = 0; i < items.length; i++) {
  const obj = items[i];
  inner += `<div class="card" id="card1">
      <img src="${obj.itemUrl}" alt="" id="itemImg"/>
      <h1 id="itemName">${obj.itemName}</h1>
      <p> ⭐ <span id="itemRating">${obj.itemRating}</span></p>
    </div>`;

  cards.innerHTML = inner;
}

// array of data. Name, type, value, rarity, money value. open a pack randomly grabs a card. if highest level rarity, print message. Clear binder button.
let pokemon = [];
let binderCards=[];
function renderAllCards(selectedType = 'all') {
    const allCards = document.getElementById('allCards');
    if (!allCards) return;

    allCards.innerHTML = '';

    const filteredPokemon = selectedType === 'all'
        ? pokemon
        : pokemon.filter(p => p.type === selectedType);

    filteredPokemon.forEach(p => {
        const card = document.createElement("div");
        card.classList.add('pokeCard');
        card.classList.add(p.type);
        card.innerHTML = `
      <h2>${p.name}</h2>
      <h4>${p.type}</h4>
      <p>${p.rarity}</p>
      <p>$ ${p.value}</p>
    `;

        allCards.appendChild(card);
    });

    if (typeof countem === 'function') {
        countem(filteredPokemon);
    }
}
async function init(){
    const response = await fetch('data/pokimons.JSON');
    pokemon = await response.json();
    showSelectScreen()
    const typeSelect=document.getElementById('types');
    typeSelect.innerHTML = '<option value="all">Show type: All</option>';

    const uniqueTypes = [...new Set(pokemon.map(p => p.type).filter(Boolean))];
    uniqueTypes.forEach(type => {
        const option = document.createElement('option');
        option.value = type;
        option.textContent = type;
        typeSelect.appendChild(option);
        typeSelect.addEventListener('change', (e) => {
            renderAllCards(e.target.value);
        });

        renderAllCards(typeSelect.value);
    });
}
function getValue(cards){
    return cards.reduce((total, card) => total + (Number(card.value) || 0), 0);
}
function countem(visibleCards = pokemon) {
    const allCount = document.getElementById("allCount");
    const binderCount = document.getElementById("binderCount");

    if (allCount) {
        allCount.innerText = `Showing ${visibleCards.length} cards with a value of $ ${getValue(visibleCards)}`;
    }
    if (binderCount) {
        binderCount.innerText = `Showing ${binderCards.length} cards with a value of $ ${getValue(binderCards)}`;
    }
}
function renderAllCards(selectedType = 'all') {
    const allCards = document.getElementById('allCards');
    if (!allCards) return;

    allCards.innerHTML = '';

    const filteredPokemon = selectedType === 'all'
        ? pokemon
        : pokemon.filter(p => p.type === selectedType);

    filteredPokemon.forEach(p => {
        const card = document.createElement("div");
        card.classList.add('pokeCard');
        card.classList.add(p.type);
        card.innerHTML = `
      <h2>${p.name}</h2>
      <h4>${p.type}</h4>
      <p>${p.rarity}</p>
      <p>$ ${p.value}</p>
    `;

        allCards.appendChild(card);
    });

    countem(filteredPokemon);
}
function showSelectScreen() {
    const app = document.getElementById('wrapper');


    app.innerHTML = `
<div id="headers">
  <select id="types">Show type:</select>
    <button id="click">Open Pack!</button>
    <button id="clear">Refresh Pack</button>
    <p id="legendaryPull" class="legendaryPull"></p>
<h1>Available Cards</h1>
<p id="allCount"></p>
</div>

    
    <div id="allCards" class="allCards"></div>
    <h2>Binder </h2>
    <p id="binderCount"></p>
    <div id="binderCards" class="binderCards"</div>
`;
    const allCards = document.getElementById('allCards');
    pokemon.forEach(p=>{
        const card = document.createElement("div")
        card.classList.add('pokeCard');
        card.classList.add(p.type)
        card.innerHTML = `
        
        <h2>${p.name}</h2>
        <h4> ${p.type}</h4>
        <p> ${p.rarity}</p>
        <p>$${p.value}</p>
      
`;
        allCards.appendChild(card);

    });

    const openBtn = document.getElementById('click');
    openBtn.addEventListener('click', () => {
        openPack();
        const clearBtn = document.getElementById('clear');
        clearBtn.addEventListener('click', () => {

            const binder=document.getElementById('binderCards');
            if (binder){
                binder.innerHTML = ``
            }
            binderCards=[];
            countem();
        });
    });
}
function openPack() {
if (pokemon.length === 0) return;

const randomCard = Math.floor(Math.random() * pokemon.length);
const p=pokemon[randomCard];
const binderBox=document.getElementById('binderCards');
const legendaryCard=document.getElementById('legendaryPull');
if (legendaryCard) {
    if ((p.rarity) === 'legendary') {
        legendaryCard.textContent = `DUDE! LEGENDARY PULL! You just found ${p.name}, valued at ${p.value}!`;
    } else {
        legendaryCard.textContent = `You pulled ${p.name}, valued at $${p.value}`;
    }

}

    const card = document.createElement("div");
    card.classList.add('pokeCard');
    card.classList.add(p.type);
    card.innerHTML = `
    <h2>${p.name}</h2>
    <h4>${p.type}</h4>
    <p>${p.rarity}</p>
    <p>$${p.value}</p>
    `;
binderBox.appendChild(card);
binderCards.push(p);
countem()
}

init()

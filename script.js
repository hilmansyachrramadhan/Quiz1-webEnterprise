const img1 = document.getElementById('img1');
const img2 = document.getElementById('img2');
const img3 = document.getElementById('img3');
const basket = document.getElementById('basket');
const basketstat = document.getElementById('basketstat');
const chtext = document.getElementById('chtext');
const bccol = document.getElementById('bccol');
const text1 = document.getElementById('text1');


const colorPopup = document.getElementById('colorPopup');
const colorInput = document.getElementById('colorInput');
const cancelBtn = document.getElementById('cancelBtn');
const okBtn = document.getElementById('okBtn');


let colorChangeMode = '';


let flowerCount = 0;


function addFlowerToBasket(imgSrc) {
    const newFlower = document.createElement('img');
    newFlower.src = imgSrc;
    newFlower.style.cursor = 'pointer';
    newFlower.style.margin = '0px';
    
    newFlower.addEventListener('click', function() {
        basket.removeChild(newFlower);
        flowerCount--;
        updateBasketStatus();
    });
    
    basket.appendChild(newFlower);
    flowerCount++;
    updateBasketStatus();
}

function updateBasketStatus() {
    basketstat.textContent = `The flower basket currently contain ${flowerCount} flowers`;
}


function showPopup(mode) {
    colorChangeMode = mode;
    colorInput.value = '';
    colorPopup.style.display = 'flex';
    colorInput.focus();
}

function hidePopup() {
    colorPopup.style.display = 'none';
}

img1.addEventListener('click', function() {
    addFlowerToBasket(img1.src);
});

img2.addEventListener('click', function() {
    addFlowerToBasket(img2.src);
});

img3.addEventListener('click', function() {
    addFlowerToBasket(img3.src);
});


chtext.addEventListener('click', function() {
    showPopup('text');
});


bccol.addEventListener('click', function() {
    showPopup('background');
});

cancelBtn.addEventListener('click', function() {
    hidePopup();
});

okBtn.addEventListener('click', function() {
    const color = colorInput.value.trim();
    
    if (color) {
        if (colorChangeMode === 'text') {
            text1.style.color = color;
        } else if (colorChangeMode === 'background') {
            document.body.style.backgroundColor = color;
        }
    }
    
    hidePopup();
});


colorInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        okBtn.click();
    }
});


colorPopup.addEventListener('click', function(e) {
    if (e.target === colorPopup) {
        hidePopup();
    }
});
let BaseURL = "https://hexarate.paikama.co/api/rates/latest";

let dropdownSelect = document.querySelectorAll(".dropdown select");
let btn = document.querySelector("form button");
let fromCurr = document.querySelector(".from select");
let toCurr = document.querySelector(".to select");
let msg = document.querySelector(".msg");
let updateDate = document.getElementById("updatedDate");



for(let select of dropdownSelect) {
    for(let contry in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = contry;
        newOption.value = contry;

        if(select.name === "from" && contry === "USD"){
            newOption.selected = "selected";
        }else if(select.name === "to" && contry === "INR"){
            newOption.selected = "selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}

const updateExchangeRate = async () => {
    let amount = document.querySelector(".amount input");
    let amtValue = amount.value;
    
    if(amtValue === "" || amtValue < 1){
        amtValue = 1;
        amount.value = 1;
    }

    const URL = `${BaseURL}/${fromCurr.value}?target=${toCurr.value}`;

    let response = await fetch(URL);
    let data = await response.json();    
    let rate = data.data.mid;
    let finalAmt = amtValue * rate;
    msg.innerText = `${amtValue} ${fromCurr.value} = ${finalAmt} ${toCurr.value}`;

    updateDate.innerText = `*${data.data.timestamp}`;

}

const updateFlag = (element) => {
    let currCode = element.value;
    let contryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${contryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
}



btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    updateExchangeRate();

});

window.addEventListener("load", () => {
    updateExchangeRate();
});


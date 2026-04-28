const BASE_URL = "https://2024-03-06.currency-api.pages.dev/v1/currencies";

const btn = document.querySelector('form button')
const fromCurr = document.querySelector('.from select')
const toCurr = document.querySelector('.to select')
const msg = document.querySelector('.msg')
const dropdowns = document.querySelectorAll('.dropdown select');
const date = document.querySelector('.date')

for(let select of dropdowns){
    for(currCode in countryList){
        let newOption = document.createElement('option')
        newOption.innerText = currCode;
        newOption.value = currCode;
        if(select.name === "from" && currCode === "USD"){
            newOption.selected = "selected"
        }else if(select.name === "to" && currCode === "INR"){
            newOption.selected = "selected"
        }
        select.append(newOption);
    }

    select.addEventListener('change',function(evt){
        updateFlag(evt.target)
    })
}

const updateFlag = (element)=>{
    let currCode = element.value;
    let countryCode = countryList[currCode]
    // console.log(countryCode)
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`
    let img = element.parentElement.querySelector("img")
    img.src = newSrc;
}

btn.addEventListener('click', function(evt){
    evt.preventDefault();
    displayResult();
})

const displayResult = async ()=>{
    let amount = document.querySelector('.amount input')
    let amtValue = amount.value
    if(amtValue === "" || amtValue <1){
        amtVal = 1;
        amount.value = "1"
    }

    console.log(fromCurr.value,toCurr.value)
    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    let response =await fetch(URL);
    let data = await response.json();
    let index = fromCurr.value.toLowerCase();
    let to = toCurr.value.toLowerCase();
    let totalAmount =amount.value;
    let exchangeCurr = (data[index][to])*totalAmount;

    msg.innerHTML = `
        <h2>${totalAmount}${fromCurr.value} = ${exchangeCurr}${toCurr.value}</h2>
    `
    date.innerHTML = `Currency Exchange Date->${data.date}`;

}

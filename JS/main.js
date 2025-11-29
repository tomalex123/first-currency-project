"use strict";

window.addEventListener("DOMContentLoaded", function () {
    const exchange = document.querySelector(".currencyExchange__icon");
    const exImge = document.querySelector("#exImge");
    const currency1 = document.getElementById("currency1");
    const currency2 = document.getElementById("currency2");
    const btn = document.querySelector("#convertBtn");
    const amount = document.getElementById("left");
    const rightValue = document.getElementById("right"); 
    const timer = document.getElementById("timer");
    
    
    function updateClock() {
    const now = new Date();
    // Format date with Armenian locale
            const options = { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            };
    timer.textContent = now.toLocaleDateString('hy-AM', options);
    }
    updateClock();                
    setInterval(updateClock, 1000);
    

    exImge.addEventListener("click", (e) => {
            e.preventDefault(); 
            let temp = currency1.value;    
        currency1.value = currency2.value;
        currency2.value = temp;    
        console.log("currency1:", currency1.value, "currency2:", currency2.value);   
        });

    const rates = {
        AMD: 1,
        USD: 387,
        EUR: 420,
        GBP: 500
    };

    const ratesUSD = {
        USD: 1,
        EUR: 0.85,
        GBP: 0.74
    }

    const ratesEUR = {
        EUR: 1,
        USD: 1.14,
        GBP: 0.74
    }

    const ratesGBP = {
        GBP: 1,
        USD: 1.28,
        EUR: 1.10
    }

    btn.addEventListener("click", () => {
        let value = parseFloat(amount.value);
        let cur1 = currency1.value;
        let cur2 = currency2.value;
        let inAMD;
        let inUSD;
        let inEUR;
        let inGBP;
        let final;

        if (!value || isNaN(value)) {
            alert("Enter a valid amount!");
            return;
        }

        if (!rates[cur1] || !rates[cur2] ) {
            alert("Please select valid currencies!");
            return;
        }
        
        // Convert: first to AMD or USD or EUR or GBP, then to target currency
        function convertAll() {
            if (cur1 == "AMD" && cur2 != "AMD") {
                inAMD = value * rates[cur1];
                final = inAMD / rates[cur2];
            } else if (cur1 != "AMD" && cur2 == "AMD") {                
                final = rates[cur1] * value;
            } else if(cur1 == "AMD" && cur2 == "AMD"){
                alert("Please change currency");                
            } else if(cur1 == "USD" && cur2 != "USD"){
                inUSD = value * ratesUSD[cur1];
                final = inUSD * ratesUSD[cur2];
            } else if(cur1 == "EUR" && cur2 != "EUR"){
                inEUR = value * ratesEUR[cur1];
                final = inEUR * ratesEUR[cur2];
            } else if(cur1 == "GBP" && cur2 != "GBP"){
                inGBP = value * ratesGBP[cur1];
                final = inGBP * ratesGBP[cur2];
            }         
            else{
                alert("Have a nice day");
                throw Error("Please do something with this mistake");
            }       
            
        }
        convertAll();

        rightValue.value = final.toFixed(2);        
    });

})









    
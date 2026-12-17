// js/rates.js - EDIT ONLY THIS FILE IN 1 MINUTE
var RATES={goldPerTola:"Rs 285,000",dollarPKR:"Rs 278.50",petrolPerLitre:"Rs 262.30",updated:"Today"};
function renderRates(){try{var els=document.querySelectorAll('[data-rate]');els.forEach(function(el){var k=el.getAttribute('data-rate');if(RATES[k])el.textContent=RATES[k];});var u=document.querySelectorAll('[data-rates-updated]');u.forEach(function(el){el.textContent=RATES.updated;});}catch(e){console.log('renderRates',e.message);}}
document.addEventListener('DOMContentLoaded',renderRates);

// -----------------------------
// Smart Crop To Cart
// script.js
// -----------------------------

// Cart Counter
let cartCount = 0;

function addCart(){

    cartCount++;

    document.getElementById("cartCount").innerHTML = cartCount;

    alert("✅ Crop Added To Cart");

}


// Shop Now Button

function shopNow(){

    window.location = "crops.html";

}


// Search Crop

function searchCrop(){

    let crop = document.getElementById("searchBox").value.toLowerCase();

    if(crop=="rice"){
        alert("🌾 Rice Available - ₹45/kg");
    }

    else if(crop=="tomato"){
        alert("🍅 Tomato Available - ₹30/kg");
    }

    else if(crop=="maize"){
        alert("🌽 Maize Available - ₹28/kg");
    }

    else if(crop=="cotton"){
        alert("🌿 Cotton Available - ₹70/kg");
    }

    else{

        alert("❌ Crop Not Found");

    }

}


// Crop Recommendation

function recommendCrop(){

    let soil = document.getElementById("soil").value;

    let result = "";

    if(soil=="Black Soil"){

        result="🌿 Cotton";

    }

    else if(soil=="Red Soil"){

        result="🥜 Groundnut";

    }

    else if(soil=="Clay Soil"){

        result="🌾 Rice";

    }

    else{

        result="Please Select Soil Type";

    }

    document.getElementById("result").innerHTML=result;

}




// Welcome Message

window.onload=function(){

alert("🌾 Welcome to Smart Crop To Cart");

}
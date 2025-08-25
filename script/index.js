function updateTotalPrice(id1,id2){
    const price = parseInt(document.getElementById(id1).innerText);
    
    const total = parseInt(document.getElementById(id2).innerText);
    const totalPrice = price + total ;

    const element = document.getElementById(id2)
    element.innerText = totalPrice;

     if(totalPrice>=200){
        const element = document.getElementById("discount");
        const total = document.getElementById("total");
        discount = totalPrice - 50 ;
        element.innerText = 50;
        total.innerText = discount;

        return 50, discount;
    }
    else if(totalPrice<200){
        const total = document.getElementById("total");
        const discount = totalPrice;
        total.innerText = discount;
        return discount;
    }

    return totalPrice;
    
   

}


document.getElementById("kitchen-1-btn").addEventListener("click", function(e){
    e.preventDefault();
    updateTotalPrice( "kitchen-1-price", "total-price");
    
})



document.getElementById("kitchen-2-btn").addEventListener("click", function(e){
    e.preventDefault();

    updateTotalPrice( "kitchen-2-price", "total-price");
})


document.getElementById("kitchen-3-btn").addEventListener("click", function(e){
    e.preventDefault();

    updateTotalPrice( "kitchen-3-price", "total-price");
})


document.getElementById("sports-1-btn").addEventListener("click", function(e){
    e.preventDefault();

    updateTotalPrice( "sports-1-price", "total-price");
})


document.getElementById("sports-2-btn").addEventListener("click", function(e){
    e.preventDefault();

    updateTotalPrice( "sports-2-price", "total-price");
})


document.getElementById("sports-3-btn").addEventListener("click", function(e){
    e.preventDefault();

    updateTotalPrice( "sports-3-price", "total-price");
})


document.getElementById("furniture-1-btn").addEventListener("click", function(e){
    e.preventDefault();

    updateTotalPrice( "furniture-1-price", "total-price");
})
document.getElementById("furniture-2-btn").addEventListener("click", function(e){
    e.preventDefault();

    updateTotalPrice( "furniture-2-price", "total-price");
})
document.getElementById("furniture-3-btn").addEventListener("click", function(e){
    e.preventDefault();

    updateTotalPrice( "furniture-3-price", "total-price");
})
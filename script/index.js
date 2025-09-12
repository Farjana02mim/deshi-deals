function updateTotalPrice(id1,id2,id3){

    const title = document.getElementById(id3).innerText;

    const price = parseInt(document.getElementById(id1).innerText);

     const  cartContainer= document.getElementById("cart-container")

    cartContainer.innerText = ""

        const newCart = document.createElement("div")
        newCart.innerHTML = `
          <div class="flex justify-center items-center bg-gray-200 rounded-xl">
                <img
                  src="./assets/kitchen-1.png" alt="" class="h-[80px] pl-1"/>
                <div class="card-body items-center text-center">
                  <h1 class="font-bold">${title}</h1>
                  <p class="text-gray-400 font-medium">${price} TK</p>
                </div>
              </div>
            `

            cartContainer.appendChild(newCart)

    
    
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
    updateTotalPrice( "kitchen-1-price", "total-price", "kitchen-1-title");
    
})



document.getElementById("kitchen-2-btn").addEventListener("click", function(e){
    e.preventDefault();

    updateTotalPrice( "kitchen-2-price", "total-price", "kitchen-2-title");
})


document.getElementById("kitchen-3-btn").addEventListener("click", function(e){
    e.preventDefault();

    updateTotalPrice( "kitchen-3-price", "total-price", "kitchen-3-title");
})


document.getElementById("sports-1-btn").addEventListener("click", function(e){
    e.preventDefault();

    updateTotalPrice( "sports-1-price", "total-price", "sports-1-title");
})


document.getElementById("sports-2-btn").addEventListener("click", function(e){
    e.preventDefault();

    updateTotalPrice( "sports-2-price", "total-price", "sports-2-title");
})


document.getElementById("sports-3-btn").addEventListener("click", function(e){
    e.preventDefault();

    updateTotalPrice( "sports-3-price", "total-price", "sports-3-title");
})


document.getElementById("furniture-1-btn").addEventListener("click", function(e){
    e.preventDefault();

    updateTotalPrice( "furniture-1-price", "total-price", "furniture-1-title");
})
document.getElementById("furniture-2-btn").addEventListener("click", function(e){
    e.preventDefault();

    updateTotalPrice( "furniture-2-price", "total-price", "furniture-2-title");
})
document.getElementById("furniture-3-btn").addEventListener("click", function(e){
    e.preventDefault();

    updateTotalPrice( "furniture-3-price", "total-price", "furniture-3-title");
})
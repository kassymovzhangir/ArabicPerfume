
function OpenWindow(){
    document.getElementById("openWindow").style.display = "flex";
}
function CloseWindow(){
    document.getElementById("openWindow").style.display = "none"
}

function OpenOrder(){
    document.getElementById("confirmation").style.display = "flex";
}

let cart = []

function AddtoCard(name,price){
    cart.push({
        name:name,
        price:price
    })
    document.getElementById("count").textContent = cart.length; 
}
function MakeOrder(){
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let emailsecond = document.getElementById("emailsecond").value;
    let tel = document.getElementById("telephone").value;
    
    if(name === "" || email === "" || tel === ""){
        alert("Запоните все поля")
    }
    else if (email !== emailsecond){
        alert("email не совпадает")
    }   
    else{
        alert("Заказ успешно оформлен ")

        document.getElementById("confirmation").style.display = "none";
    }   
}
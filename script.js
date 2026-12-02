document.addEventListener("DOMContentLoaded", () => {

  // codice per selezione vm e display

  const radios = document.querySelectorAll('input[name="vm"]');
  const menu = document.querySelector(".menu");
  const display = document.getElementById("display");

  radios.forEach(radio => {
    radio.addEventListener("change", () => {
      if (radio.checked) {
        switch (radio.value) {
          case "vm1":
            display.innerHTML = `
                  <div class = "product-grid-vm1">
                  
                      <div class="product-vm1">
                        <img src="snack-vm1/sn1.jpg" alt="Prodotto 1" width="125%">
                        <p>Oliveto Water - 1.20$</p>
                      </div>

                      <div class="product-vm1">
                        <img src="snack-vm1/sn1.jpg" alt="Prodotto 2" width="125%">
                        <p>Oliveto Water - 1.20$</p>
                      </div>

                      <div class="product-vm1">
                        <img src="snack-vm1/sn2.jpg" alt="Prodotto 3" width="125%">
                        <p>Guizza Water - 0.20$</p>
                      </div>

                      <div class="product-vm1">
                        <img src="snack-vm1/sn2.jpg" alt="Prodotto 4" width="125%">
                        <p>Guizza Water - 0.20$</p>
                      </div>

                      <div class="product-vm1">
                        <img src="snack-vm1/sn3.jpg" alt="Prodotto 5" width="125%">
                        <p>Caffe Latte - 3$</p>
                      </div>

                      <div class="product-vm1">
                        <img src="snack-vm1/sn3.jpg" alt="Prodotto 6" width="125%">
                        <p>Caffe Latte - 3$</p>
                      </div>

                      <div class="product-vm1">
                        <img src="snack-vm1/sn4.jpg" alt="Prodotto 7" width="125%">
                        <p>Battery - 0.80$</p>
                      </div>

                      <div class="product-vm1">
                        <img src="snack-vm1/sn5.jpg" alt="Prodotto 8" width="125%">
                        <p>Amarissimo Caffe - 1.50$</p>
                      </div>

                      <div class="product-vm1">
                        <img src="snack-vm1/sn6.jpg" alt="Prodotto 1" width="125%">
                        <p>Pampero Rum - 24$</p>
                      </div>

                      <div class="product-vm1">
                        <img src="snack-vm1/sn6.jpg" alt="Prodotto 2" width="125%">
                        <p>Pampero Rum - 24$</p>
                      </div>

                      <div class="product-vm1">
                        <img src="snack-vm1/sn7.jpg" alt="Prodotto 3" width="125%">
                        <p>Gin - 15$</p>
                      </div>

                      <div class="product-vm1">
                        <img src="snack-vm1/sn7.jpg" alt="Prodotto 4" width="125%">
                        <p>Gin - 15$</p>
                      </div>

                      <div class="product-vm1">
                        <img src="snack-vm1/sn8.jpg" alt="Prodotto 5" width="125%">
                        <p>Grappino - 8$</p>
                      </div>

                      <div class="product-vm1">
                        <img src="snack-vm1/sn8.jpg" alt="Prodotto 6" width="125%">
                        <p>Grappino - 8$</p>
                      </div>

                      <div class="product-vm1">
                        <img src="snack-vm1/sn9.jpg" alt="Prodotto 7" width="125%">
                        <p>Mayo - 3$</p>
                      </div>

                      <div class="product-vm1">
                        <img src="snack-vm1/sn10.jpg" alt="Prodotto 8" width="125%">
                        <p> Pomegranade Drink - 5$</p>
                      </div>

                      <div class="product-vm1">
                        <img src="snack-vm1/sn11.jpg" alt="Prodotto 1" width="125%">
                        <p>Ketchup - 2.50$</p>
                      </div>

                      <div class="product-vm1">
                        <img src="snack-vm1/sn11.jpg" alt="Prodotto 2" width="125%">
                        <p>Ketchup - 2.50$</p>
                      </div>

                      <div class="product-vm1">
                        <img src="snack-vm1/sn12.jpg" alt="Prodotto 3" width="125%">
                        <p>White Monster - Free!</p>
                      </div>

                      <div class="product-vm1">
                        <img src="snack-vm1/sn12.jpg" alt="Prodotto 4" width="125%">
                        <p>White Monster - Free!</p>
                      </div>

                      <div class="product-vm1">
                        <img src="snack-vm1/sn13.jpg" alt="Prodotto 5" width="125%">
                        <p>Empty Bottle - 12$</p>
                      </div>

                      <div class="product-vm1">
                        <img src="snack-vm1/sn13.jpg" alt="Prodotto 6" width="125%">
                        <p>Empty Bottle - 12$</p>
                      </div>

                      <div class="product-vm1">
                        <img src="snack-vm1/sn14.jpg" alt="Prodotto 7" width="125%">
                        <p>PLACE
                        HOLDER</p>
                      </div>

                      <div class="product-vm1">
                        <img src="snack-vm1/sn14.jpg" alt="Prodotto 8" width="125%">
                        <p>PLACE
                        HOLDER</p>
                      </div>

                  </div>
    
            `;
            menu.classList.remove("menu-vm2");
            menu.classList.add("menu-vm1");
            break;
          case "vm2":
            display.innerHTML = `
                  <div class = "product-grid-vm2">
                  
                      <div class="product-vm2">
                        <img src="snack-vm2/sn1.jpg" alt="Prodotto 1">
                        <p>Onigiri - 3$</p>
                      </div>

                      <div class="product-vm2">
                        <img src="snack-vm2/sn2.jpg" alt="Prodotto 2">
                        <p>Hotdog - 6$</p>
                      </div>

                      <div class="product-vm2">
                        <img src="snack-vm2/sn3.jpg" alt="Prodotto 3">
                        <p>Sgorbio - 333£</p>
                      </div>

                      <div class="product-vm2">
                        <img src="snack-vm2/sn1.jpg" alt="Prodotto 4">
                        <p></p>Onigiri - 3$</p>
                      </div>

                      <div class="product-vm2">
                        <img src="snack-vm2/sn4.jpg" alt="Prodotto 5">
                        <p>Corndog - 6$</p>
                      </div>

                      <div class="product-vm2">
                        <img src="snack-vm2/sn5.jpg" alt="Prodotto 6">
                        <p>Random Fish - ???$</p>
                      </div>

                      <div class="product-vm2">
                        <img src="snack-vm2/sn1.jpg" alt="Prodotto 7">
                        <p>Onigiri - 3$</p>
                      </div>

                      <div class="product-vm2">
                        <img src="snack-vm2/sn6.jpg" alt="Prodotto 8">
                        <p>Bento Box - 18$</p>
                      </div>

                      <div class="product-vm2">
                        <img src="snack-vm2/sn7.jpg" alt="Prodotto 9">
                        <p>Ramen - 10$</p>
                      </div>      
                  </div>
            `;
            menu.classList.remove("menu-vm1");
            menu.classList.add("menu-vm2");
            break;
          default:
            display.textContent = "";
            menu.classList.remove("menu-vm1", "menu-vm2");
        }
      }
    });
  });

  // codice per il portafoglio

  const wallet = document.getElementById("wallet");
  const saldoEl = document.getElementById("saldo");
  let isOpen = false;
  let saldo = (Math.random() * 5 + 1).toFixed(2); 


  if (wallet) {
    wallet.addEventListener("click", () => {
      if (isOpen) {
        wallet.src = "Images/Wallet/wallet_closed.jpg";
        saldoEl.textContent = "";
      } else {
        wallet.src = "Images/Wallet/wallet_open.jpg";
        saldoEl.innerHTML = `<span class="numero">${saldo}</span><span class="euro">€</span>`;
      }
      isOpen = !isOpen;
    });
  }
});

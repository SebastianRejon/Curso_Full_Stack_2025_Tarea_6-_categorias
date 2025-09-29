const contenedor = document.getElementById("productos");
contenedor.innerHTML = "";
let i;
for (i=0; i < 10; i++) {
    let cardModal = document.createElement("div");
    cardModal.setAttribute("class","col-12 col-sm-6 col-md-4 d-flex justify-content-center mb-4");
    cardModal.innerHTML = `
    <div class="card text-center mb-3" style="width: 15rem;">
     <div class="card-body">
          <h5 class="card-title">Mujeres</h5>
          <img src="./src/assets/img/hero/moda1.jpg" class="card-img-top" alt="...">
          <!--Boton despliga modal-->
          <button type="button" class="btn btn-primary mt-3" data-bs-toggle="modal" data-bs-target="#staticBackdrop">Ver
            más</button>
          <!-- Modal -->
          <div class="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1"
            aria-labelledby="staticBackdropLabel" aria-hidden="true">
            <div class="modal-dialog">
              <div class="modal-content">
                <div class="modal-header">
                  <h1 class="modal-title fs-5" id="staticBackdropLabel">Nombre del producto</h1>
                  <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                  <p><i class="fa-solid fa-tag"></i> Descripción</p>
                  <p><i class="fa-solid fa-dollar-sign"></i> 12500</p>

                </div>
                <div class="modal-footer">
                  <button type="button" class="btn btn-primary" data-bs-dismiss="modal" id="liveToastBtn">
                    Cerrar</button>
                  <button class="btn btn-primary"><i class="fa-solid fa-cart-shopping"></i> Comprar</button>
                </div>
              </div>
            </div>
          </div>
          </div>
          </div>
    `;
    contenedor.appendChild(cardModal);
}

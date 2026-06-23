//localStorage.setItem("carrito", "");

import { alertErrorRight } from "../swAlert.js";
import { num_carrito } from "./productos.js";

const mostrarProductos = () => {
  const storage = localStorage.getItem("carrito");
  const productos_carrito = JSON.parse(storage);

  if (productos_carrito.length) {
    if (Array.isArray(productos_carrito)) {
      if (productos_carrito.length > 0) {
        let carrito = $(".lista_carrito");
        let items = "";

        if (productos_carrito.length > 0) {
          console.log(productos_carrito);
          productos_carrito.map((item) => {
            items += `
            
            <div class="col-12 card-carrito"  >

                <div class="row item-car">
                    <div class="col-lg-1 col-md-4 col-sm-12 img_item_car">
                        <img src="${item.img}" alt="">
                    </div>
                    <div class="info_item_car col-lg-8 col-md-8 col-sm-12 p-2 fw-bold">
                        <p class="fs-6">${item.nombre}</p>
                        <p class="lbl_cat">${item.categoria}</p>
                        <p class="precio_item_carrito">S/ ${item.precio_unitario}</p>
                    </div>
                    <div class="actions_item_car col-lg-3 col-md-12 col-sm-12 p-2">

                        <button class="more btn_item" dt_btn="${item.id_libro}" tp_opt="add">
                            <i class="fa-solid fa-plus"></i>
                        </button>

                        <span class="cant-item-car">${item.cantidad}</span>

                        <button class="quit btn_item"  dt_btn="${item.id_libro}" tp_opt="quit">
                            <i class="fa-solid fa-minus"></i>
                        </button>

                      <div class="del_lib" dt_btn="${item.id_libro}" >
                        <i class="fa-solid fa-trash"></i>
                      </div>

                    </div>
                </div>

            </div>

            `;
          });
        }

        carrito.html(items);
      }
    }
  } else {
    $(".lista_carrito").html("");
  }
  cargar_importes();
};

const aumenta_disminuir = (valor, id_libro) => {
  const storage = localStorage.getItem("carrito");
  const productos_carrito = JSON.parse(storage);
  const prod_temp = [];

  productos_carrito.map((item) => {
    console.log(item.id_libro + "---" + id_libro);
    if (item.id_libro == id_libro) {
      const valor_cantidad = item.cantidad + valor;
      const stock = item.stock;

      if (valor_cantidad > 0) {
        prod_temp.push({
          id_libro: item.id_libro,
          nombre: item.nombre,
          categoria: item.categoria,
          cantidad: valor_cantidad,
          stock: item.stock,
          precio_unitario: item.precio_unitario,
          img: item.img,
        });
      } else if (valor_cantidad > stock) {
        alertErrorRight("La cantidad a agregar supera el stock");
      }
    } else {
      prod_temp.push({
        id_libro: item.id_libro,
        nombre: item.nombre,
        categoria: item.categoria,
        cantidad: item.cantidad,
        stock: item.stock,
        precio_unitario: item.precio_unitario,
        img: item.img,
      });
    }
  });

  localStorage.setItem("carrito", JSON.stringify(prod_temp));
  num_carrito();
  mostrarProductos();
};

const cargar_importes = () => {
  const productos_en_lista = JSON.parse(localStorage.getItem("carrito"));
  if (Array.isArray(productos_en_lista)) {
    if (productos_en_lista.length > 0) {
      let stotal = 0;
      let igv = 0;
      let tot = 0;

      productos_en_lista.map((item) => {
        tot += parseFloat(item.precio_unitario) * parseFloat(item.cantidad);
      });

      stotal = (tot / 1.8).toFixed(2);
      igv = (tot - stotal).toFixed(2);

      $(".stotal").html("S/ " + stotal);
      $(".igv").html("S/ " + igv);
      $(".total").html("S/ " + tot);
    } else {
      $(".stotal").html("S/ 0.00");
      $(".igv").html("S/ 0.00");
      $(".total").html("S/ 0.00");
    }
  }
};

$("body").on("click", ".btn_item", function () {
  const _id_libro = $(this).attr("dt_btn");
  const _tipo = $(this).attr("tp_opt");
  const valor = _tipo == "add" ? 1 : -1;

  aumenta_disminuir(valor, _id_libro);
});

$("body").on("click", ".del_lib", function () {
  const cod = $(this).attr("dt_btn");
  const jsonLibs = JSON.parse(localStorage.getItem("carrito"));
  if (Array.isArray(jsonLibs)) {
    console.log(cod);
    const data = jsonLibs.filter((item) => item.id_libro != cod);
    localStorage.setItem("carrito", JSON.stringify(data));
    mostrarProductos();
    num_carrito();
  }
});

$(document).ready(function () {
  mostrarProductos();
  num_carrito();
});

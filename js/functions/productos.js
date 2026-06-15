import { ServicioProductos } from "../../services/services.productos.js";
import { alertErrorRight, alertSuccessRight } from "../swAlert.js";

const servProducto = new ServicioProductos();
export let lista_libros = [];
export let libros_seleccionados = [];

export const num_carrito = () => {
  if (localStorage.getItem("carrito") == "") {
    $(".num_car").html("0");
  } else {
    const items = JSON.parse(localStorage.getItem("carrito"));

    if (Array.isArray(items)) {
      console.log(items);
      $(".num_car").html(items.length);
    }
  }
};

const llenarLibros = async (categoria) => {
  let content = $(".books-list");
  let book = "";

  if ($(".mant-libros").html() == undefined) {
    if (Array.isArray(lista_libros)) {
      lista_libros.map((item) => {
        console.log(categoria + "----" + item.categoria_id);
        if (
          categoria == "" ||
          (categoria != "" && categoria == item.categoria_id.categoria_id)
        ) {
          book += `
      <div class="col-lg-2 col-md-4 col-sm-9 m-3 p-3 card-book">

        <div class="head-card-book p-1">
            <img src="${item.portada}">
        </div>

        <div class="body-card-book">
            <p class="name_book">${item.nombre}</p>
            <p class="categ_book"><div class="lbl_cat"> ${item.categoria_id.nombre_categoria}</div></p>
            <div class="price_book">
                S/ ${item.precio}               
            </div>

             <button class="btn_buy" cod_prod=${item.producto_id}>
                    <i class="fa-solid fa-cart-shopping"></i> Agregar
                </button>

        </div>

    </div>
      `;
        }
      });

      content.html(book);
    }
  }
};

const agrega_producto_carrito = () => {
  const valor_localstorage = JSON.parse(localStorage.getItem("carrito"));
  num_carrito();
};

//-------------------------------------------------------------------------------------

const agregarNuevoProductoCarrito = (libro_select) => {
  libros_seleccionados.push({
    id_libro: libro_select[0].producto_id,
    nombre: libro_select[0].nombre,
    cantidad: 1,
    stock: libro_select[0].stock_actual,
    precio_unitario: libro_select[0].precio,
    img: libro_select[0].portada,
  });
  num_carrito();
  alertSuccessRight("Producto agregado al carrito");
};

const listaProductos = async () => {
  const productos = await servProducto.getProductos();
  lista_libros = productos;
  llenarLibros("");
};

$("body").on("click", ".categoria_libro", function () {
  const cod_categoria = $(this).attr("cat_cod");
  llenarLibros(cod_categoria);
});

$("body").on("click", ".btn_buy", function () {
  const id_prod = $(this).attr("cod_prod");
  const items_seleccionados = libros_seleccionados.length;
  const libro_select = lista_libros.filter(
    (item) => item.producto_id == id_prod,
  );

  if (items_seleccionados > 0) {
    const book = libros_seleccionados.filter(
      (item, indx) => item.id_libro == id_prod,
    );

    const idLib = book.length > 0 ? book[0].id_libro : 0;

    if (idLib > 0) {
      const cant = book[0].cantidad + 1 ?? 0;
      const stock = book[0].stock ?? 0;

      if (cant > stock) {
        alertErrorRight("El stock es menor a la cantidad a agregar.");
      } else {
        libros_seleccionados.map((item, index) => {
          if (item.id_libro == idLib) {
            item.cantidad = cant;
            alertSuccessRight("Producto agregado al carrito");
          }
        });
      }
    } else {
      agregarNuevoProductoCarrito(libro_select);
    }
  } else {
    agregarNuevoProductoCarrito(libro_select);
  }

  localStorage.setItem("carrito", JSON.stringify(libros_seleccionados));
  num_carrito();
});

const saveBook = async () => {
  const data = {
    nombre: $("#nombre").val(),
    portada: $("#portada").val(),
    descripcion: $("#descripcion").val(),
    precio: $("#precio").val(),
    stock_actual: $("#stock").val(),
    stock_minimo: $("#stock_minimo").val(),
    categoria_id: {
      categoria_id: $("#categoria").val(),
    },
  };

  if (data.nombre == "") {
    alertErrorRight("Ingresar el nombre");
  } else if (data.descripcion == "") {
    alertErrorRight("Agregar la descripción");
  } else if (data.precio <= 0) {
    alertErrorRight("Ingresar el precio.");
  } else if (data.stock_actual <= 0) {
    alertErrorRight("Ingresar el stock.");
  } else if (data.stock_minimo <= 0) {
    alertErrorRight("Agregar el stock minimo.");
  } else {
    await servProducto.postLibros(data).then((resp) => {
      if (resp.success) {
        $("#exampleModal").modal("hide");

        if (resp.success == true) {
          alertSuccessRight(resp.message);
        } else {
          alertErrorRight(resp.message);
        }
        listar_productos_tabla();
      }
    });
  }
};

const listar_productos_tabla = async () => {
  const productos = await servProducto.getProductos();
  lista_libros = productos;
  console.log(lista_libros);
  if (Array.isArray(lista_libros)) {
    let tboby = $(".tbl-libs tbody");
    tboby.html("");
    lista_libros.map((item, index) => {
      tboby.append(
        `
        <tr>
                    <th scope="col">${index + 1}</th>
                    <th scope="col">${item.categoria_id.nombre_categoria}</th>
                    <th scope="col">${item.nombre}</th>
                    <th scope="col">${item.descripcion}</th>
                    <th scope="col">${item.portada}</th>
                    <th scope="col">${item.precio}</th>
                    <th scope="col">${item.stock_actual}</th>
                    <th scope="col">${item.stock_minimo}</th>

                    <th scope="col">
                    <button type="button" cod_edit="${item.producto_id}" class="btn btn-edit" data-bs-toggle="modal"
            data-bs-target="#exampleModal">
                    <i class="fa-solid fa-pen-to-square"></i>
                    </button>              
                    </th>


                </tr>

        `,
      );
    });
  }
};

$(".new-book").click(function () {
  saveBook();
});

$("body").on("click", ".btn-edit", function () {
  const cod = $(this).attr("cod_edit");
  const libro = lista_libros.filter((item) => item.producto_id == cod);
  console.log(libro);
  $("#id").val(libro[0].producto_id);
  $("#nombre").val(libro[0].nombre);
  $("#portada").val(libro[0].portada);
  $("#descripcion").val(libro[0].descripcion);
  $("#precio").val(libro[0].precio);
  $("#stock").val(libro[0].stock_actual);
  $("#stock_minimo").val(libro[0].stock_minimo);
  $("#categoria").val(libro[0].categoria_id.categoria_id);

  $(".link_portada").html(
    `<a href="${libro[0].portada}" target="_blank">${libro[0].portada}</a>`,
  );
});

$(this).ready(() => {
  listaProductos();
  listar_productos_tabla();
  num_carrito();
});

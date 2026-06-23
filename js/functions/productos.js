import { ServicioProductos } from "../../services/services.productos.js";
import { alertErrorRight, alertSuccessRight } from "../swAlert.js";

const servProducto = new ServicioProductos();
export let lista_libros = [];
export let libros_seleccionados = [];
let timer;

export const num_carrito = () => {
  if (localStorage.getItem("carrito") == "") {
    $(".num_car").html("0");
  } else {
    const items = JSON.parse(localStorage.getItem("carrito"));

    if (Array.isArray(items)) {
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

            <div class="btns_buys">
             <button class="btn_buy" cod_prod=${item.producto_id}>
                    <i class="fa-solid fa-cart-shopping"></i> Agregar
                </button>
</div>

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
    categoria: libro_select[0].categoria_id.nombre_categoria,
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

const new_book = () => {
  $("#nombre").val("");
  $("#portada").val("");
  $("#descripcion").val("");
  $("#precio").val("0.00");
  $("#stock").val("0");
  $("#stock_minimo").val("0");
  $("#categoria").val(1);
};

//--- nuevo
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
    await servProducto.postLibros(data).then(async (resp) => {
      if (resp.success) {
        $("#exampleModal").modal("hide");

        if (resp.success == true) {
          alertSuccessRight(resp.message);
          new_book();
          await listaLibros();
          listar_productos_tabla();
        } else {
          alertErrorRight(resp.message);
        }
      }
    });
  }
};

//------------------ editar
const edit = async (id) => {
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
    await servProducto.putLibros(id, data).then(async (resp) => {
      if (resp.success) {
        $("#exampleModal").modal("hide");

        if (resp.success == true) {
          alertSuccessRight(resp.message);
          new_book();
          await listaLibros();
          listar_productos_tabla();
        } else {
          alertErrorRight(resp.message);
        }
      }
    });
  }
};

const grabar = () => {
  const id = $("#id").val();
  if (id == 0) {
    saveBook();
  } else {
    edit(id);
  }
};

const listaLibros = async () => {
  const productos = await servProducto.getProductos();
  lista_libros = productos;
};

const listar_productos_tabla = async () => {
  if (Array.isArray(lista_libros)) {
    let tboby = $(".tbl-libs tbody");
    tboby.html("");
    lista_libros.map((item, index) => {
      tboby.append(
        `
        <tr>
                    <td>${index + 1}</td>
                    <td>${item.categoria_id.nombre_categoria}</td>
                    <td>${item.nombre}</td>
                    <td>${item.descripcion}</td>
                    <td>${item.portada}</td>
                    <td>${item.precio}</td>
                    <td>${item.stock_actual}</td>
                    <td>${item.stock_minimo}</td>

                    <td>
                    <button type="button" cod_edit="${item.producto_id}" class="btn btn-edit" data-bs-toggle="modal"
            data-bs-target="#exampleModal">
                    <i class="fa-solid fa-pen"></i>
                    </button>              
                    </td>


                </tr>

        `,
      );
    });
  }
};

$("#buscar_libro").keyup(function () {
  const texto = $(this).val();
  clearTimeout(timer);
  timer = setTimeout(async () => {
    await listaLibros();
    const filter = lista_libros.filter((item) =>
      item.nombre.toLowerCase().includes(texto),
    );

    lista_libros = filter;
    listar_productos_tabla();
  }, 1500);
});

$(".new-book").click(function () {
  grabar();
});

$("body").on("click", ".btn-edit", function () {
  const cod = $(this).attr("cod_edit");
  const libro = lista_libros.filter((item) => item.producto_id == cod);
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

$(this).ready(async () => {
  listaProductos();
  await listaLibros();
  listar_productos_tabla();
  num_carrito();
});

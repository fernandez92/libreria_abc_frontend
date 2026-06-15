import { ServicioCategoria } from "../../services/services.categoria.js";
import { num_carrito } from "./productos.js";

const serviceCategoria = new ServicioCategoria();

const listarCategorias = async () => {
  if ($(".mant-libros").html() == undefined) {
    const categorias = await serviceCategoria.getCategorias();

    let content = $(".categ-libro");
    let items = `
  <div class="categoria_libro categoria_active" cat_cod="">
TODOS
    </div>
   `;
    if (Array.isArray(categorias)) {
      categorias.map((item) => {
        items += `
      <div class=" categoria_libro" cat_cod="${item.categoria_id}">
      ${item.nombre_categoria}
    </div>
`;
      });
    }

    content.html(items);
  }
};

const lista_categorias_combo = async () => {
  const categorias = await serviceCategoria.getCategorias();
  if (Array.isArray(categorias)) {
    categorias.map((item) => {
      $("#categoria").append(`
      <option value="${item.categoria_id}">
      ${item.nombre_categoria}
    </option>
`);
    });
  }
};

$(this).ready(() => {
  listarCategorias();
  lista_categorias_combo();
  num_carrito();
});

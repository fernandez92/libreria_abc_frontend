import { ServicioClientes } from "../../services/services.clientes.js";
import { alertErrorRight, alertSuccessRight } from "../swAlert.js";
import { num_carrito } from "./productos.js";
import {
  returnERROR_empty,
  returnERROR_general,
  table_build,
} from "./utils.js";

export let lista_de_clientes = [];
const clsClientes = new ServicioClientes();
let debounce;

const listar_clientes = async () => {
  lista_de_clientes = await clsClientes.getClientes();
};

//buscar clientes - lista desplegable --------------------------
//--------------------------------------------------------------
$("#cliente").keyup(function (e) {
  let texto = e.target.value;

  if (texto != "") {
    let clienteTemp = [];

    clienteTemp = lista_de_clientes.filter((cliente) =>
      cliente.nombre_completo.toLowerCase().includes(texto.toLowerCase()),
    );

    let cont = $(".cli_list");
    let items = "";

    if (clienteTemp.length > 0) {
      clienteTemp.forEach((element) => {
        items += `<div class="cli_itm" cod_cli="${element.cliente_id}">${element.nombre_completo}</div>`;
      });

      cont.html(items);
    } else {
      cont.html("");
    }
  } else {
    $("#cliente").attr("cod_sel", "0");
    $(".cli_list").html("");
  }
});

//-------------- serie segun tipo documento -------------------------------
$("#tipo_documento").change(function () {
  const tipo_doc = $(this).val();
  const series = {
    TIKET: "TK01",
    BOLETA: "B001",
    FACTURA: "F001",
  };

  const serie = series[tipo_doc];

  $("#serie").html(
    serie
      ? `<option value="${serie}">${serie}</option>`
      : `<option value="0">Seleccionar</option>`,
  );
});
//-------------------------------------------------------------------------------

$("body").on("click", ".cli_itm", function () {
  let idcli = $(this).attr("cod_cli");
  let cli_select = lista_de_clientes.find((item) => (item.cliente_id = idcli));

  if (cli_select.length > 0) {
    $("#cliente").val(cli_select[0].nombre_completo);
    $("#cliente").attr("cod_sel", cli_select[0].cliente_id);
    $(".cli_list").html("");
  }
});

const cargar_tabla = async () => {
  const fields = [
    "nombre_completo",
    "documento_identidad",
    "direccion",
    "telefono",
  ];
  await table_build(
    ".tbl-clis tbody",
    lista_de_clientes,
    fields,
    "cliente_id",
    "btn-edit-cli",
  );
};

const listar_clientes_report = async () => {
  const tabla = $(".tbl-clis");
  if (tabla.length === 0) return;
  await listar_clientes();
  cargar_tabla();
};

//--- grabar nuevo cliente --------------------------------------------
async function grabar(data) {
  if (!returnERROR_empty(data.nombre_completo.trim(), "Ingresar los nombres"))
    return;
  if (
    !returnERROR_empty(
      data.documento_identidad.trim(),
      "Ingresar el número de documento",
    )
  )
    return;

  try {
    const resp = await clsClientes.postCliente(data);
    if (resp.success) {
      $("#exampleModal").modal("hide");
      $("#nombres,#nrodoc,#telefono,#direccion").val("");
      alertSuccessRight(resp.message);
      await listar_clientes_report();
    } else {
      alertErrorRight(resp.message);
    }
  } catch (error) {
    returnERROR_general(error);
  }
}
//------ fin grabar------------------------------------------------------

//------------------ editar ----------------------------------------------------
async function editar(data, id) {
  if (!returnERROR_empty(data.nombre_completo.trim(), "Ingresar los nombres"))
    return;
  if (
    !returnERROR_empty(
      data.documento_identidad.trim(),
      "Ingresar el número de documento",
    )
  )
    return;

  try {
    const resp = await clsClientes.putCliente(data, id);
    if (resp.success) {
      $("#exampleModal").modal("hide");
      $("#nombres,#nrodoc,#telefono,#direccion").val("");
      alertSuccessRight(resp.message);
      await listar_clientes_report();
    } else {
      alertErrorRight(resp.message);
    }
  } catch (error) {
    returnERROR_general(error);
  }
}
//------------ fin editar ---------------------------------------------------------

//---- grabar o editar datos del cliente -------------------------------------------
$(".new-cli").click(async function () {
  const data = {
    nombre_completo: $("#nombres").val(),
    documento_identidad: $("#nrodoc").val(),
    telefono: $("#telefono").val(),
    direccion: $("#direccion").val(),
  };
  const id = $("#id").val();
  if (id == "0") {
    grabar(data);
  } else {
    editar(data, id);
  }
});
//---------------------------------------------------------------------------------

//-------------------- buscar cliente ------------------------------------------------
$("#buscar_cliente").keyup(function (e) {
  const value = $(this).val();

  clearTimeout(debounce);

  debounce = setTimeout(async () => {
    await listar_clientes();
    const filter = lista_de_clientes.filter((item) =>
      item.nombre_completo?.toLowerCase().includes(value),
    );
    lista_de_clientes = filter;

    cargar_tabla();
  }, 500);
});

//--------------------- buscar cliente --------------------------------------------

$(".btn-new_cli").click(() => {
  $("#id").val("0");
  $("#nombres,#nrodoc,#telefono,#direccion").val("");
});

$("body").on("click", ".btn-edit-cli", async function () {
  const info = lista_de_clientes.find(
    (item) => item.cliente_id == $(this).attr("cod_edit"),
  );
  if (info) {
    $("#id").val(info.cliente_id);
    $("#nombres").val(info.nombre_completo);
    $("#nrodoc").val(info.documento_identidad);
    $("#telefono").val(info.telefono);
    $("#direccion").val(info.direccion);
  }
});

$(document).ready(function () {
  listar_clientes();
  listar_clientes_report();
  num_carrito();
});

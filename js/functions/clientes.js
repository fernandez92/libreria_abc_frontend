import { ServicioClientes } from "../../services/services.clientes.js";
import { alertErrorRight, alertSuccessRight } from "../swAlert.js";
import { num_carrito } from "./productos.js";

export let lista_de_clientes = [];
const clsClientes = new ServicioClientes();

const listar_clientes = async () => {
  lista_de_clientes = await clsClientes.getClientes();
};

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

$("#tipo_documento").change(function (e) {
  const tipo_doc = e.target.value;
  let select = $("#serie");
  let opt = "";
  if (tipo_doc == "TICKET") {
    opt = `<option value="TK01">TK01</option>`;
  } else if (tipo_doc == "BOLETA") {
    opt = `<option value="B001">B001</option>`;
  } else if (tipo_doc == "FACTURA") {
    opt = `<option value="F001">F001</option>`;
  }
  select.html(opt);
});

$("body").on("click", ".cli_itm", function () {
  let idcli = $(this).attr("cod_cli");
  let cli_select = lista_de_clientes.splice(
    (item) => (item.cliente_id = idcli),
  );

  if (cli_select.length > 0) {
    $("#cliente").val(cli_select[0].nombre_completo);
    $("#cliente").attr("cod_sel", cli_select[0].cliente_id);
    $(".cli_list").html("");
  }
});

const listar_clientes_report = async () => {
  if ($(".tbl-clis")) {
    await listar_clientes().then(() => {
      (console.log(lista_de_clientes),
        lista_de_clientes.map((cli, index) => {
          $(".tbl-clis tbody").append(`
            <tr>
                    <th scope="row">${index + 1}</th>
                    <td>${cli.nombre_completo}</td>
                    <td>${cli.documento_identidad}</td>
                    <td>${cli.direccion}</td>
                    <td>${cli.telefono}</td>
                </tr>
            `);
        }));
    });
  }
};

$(".new-cli").click(async function () {
  const data = {
    nombre_completo: $("#nombres").val(),
    documento_identidad: $("#nrodoc").val(),
    telefono: $("#telefono").val(),
    direccion: $("#direccion").val(),
  };

  if (data.nombre_completo == "") {
    alertErrorRight("Ingresar los nombres");
  } else if (data.documento_identidad == "") {
    alertErrorRight("Ingresar el número de documento de identidad");
  } else {
    console.log(data);
    await clsClientes.postCliente(data).then((resp) => {
      if (resp.success) {
        $("#exampleModal").modal("hide");

        if (resp.success == true) {
          alertSuccessRight(resp.message);
        } else {
          alertErrorRight(resp.message);
        }
        listar_clientes_report();
      }
    });
  }
});

$(document).ready(function () {
  listar_clientes();
  listar_clientes_report();
  num_carrito();
});

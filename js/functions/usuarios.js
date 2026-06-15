import { ServicioUsuario } from "../../services/services.usuario.js";
import { alertErrorRight, alertSuccessRight } from "../swAlert.js";
import { num_carrito } from "./productos.js";

const clsUsuario = new ServicioUsuario();
let lstUsuarios = [];

const listarUsuarios = async () => {
  lstUsuarios = await clsUsuario.getUsuarios();
  console.log(lstUsuarios);

  if ($(".tbl-usus")) {
    lstUsuarios.map((usu, index) => {
      $(".tbl-usus tbody").append(`
              <tr>
                      <th scope="row">${index + 1}</th>
                      <td>${usu.username}</td>
                      <td>${usu.rol}</td>
                      <td>*******</td>
                      <th scope="col">
                    <button type="button" cod_edit="${usu.usuairo_id}" class="btn btn-edit" data-bs-toggle="modal"
            data-bs-target="#exampleModal">
                    <i class="fa-solid fa-pen"></i>
                    </button>              
                    </th>

                       
                  </tr>
              `);
    });
  }
};

const grabar_usuario = async () => {
  const data = {
    username: $("#usuario").val(),
    password_hash: $("#clave").val(),
    rol: $("#rol").val(),
  };

  console.log(data);

  if (data.username == "") {
    alertErrorRight("Ingresar el nombre");
  } else if (data.password_hash == "") {
    alertErrorRight("Ingresar la clave");
  } else {
    await clsUsuario.postUsuarios(data).then((resp) => {
      //console.log(resp);
      if (resp.success) {
        $("#exampleModal").modal("hide");

        if (resp.success == true) {
          alertSuccessRight(resp.message);
        } else {
          alertErrorRight(resp.message);
        }
        listarUsuarios();
      }
    });
  }
};

$(".new-usu").click(function () {
  grabar_usuario();
});

$(document).ready(function () {
  listarUsuarios();
  num_carrito();
});

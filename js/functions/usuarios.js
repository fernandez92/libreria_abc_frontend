import { ServicioUsuario } from "../../services/services.usuario.js";
import { alertErrorRight, alertSuccessRight } from "../swAlert.js";
import { num_carrito } from "./productos.js";
import { returnERROR_empty, table_build } from "./utils.js";

const clsUsuario = new ServicioUsuario();
let lstUsuarios = [];
let timer;

const listarUsuarios = async () => {
  lstUsuarios = await clsUsuario.getUsuarios();
};

const newUser = () => {
  $("#id").val("0");
  $("#usuario,#clave").val("");
  $("#rol").val("ADMIN");
};

const cargarTabla = async () => {
  if ($(".tbl-usus")) {
    const fields = ["username", "rol", "none"];
    await table_build(
      ".tbl-usus tbody",
      lstUsuarios,
      fields,
      "id_usuario",
      "btn_edit_usu",
    );
  }
};

$(".btn-new_cli").click(() => {
  newUser();
});

const grabar = async () => {
  const data = {
    username: $("#usuario").val(),
    password_hash: $("#clave").val(),
    rol: $("#rol").val(),
  };

  if (!returnERROR_empty(data.username.trim(), "Ingresar el usuario")) return;
  if (!returnERROR_empty(data.password_hash.trim(), "Ingresar la clave"))
    return;
  const response = await clsUsuario.postUsuarios(data);
  $("#exampleModal").modal("hide");
  response.success
    ? alertSuccessRight(response.message)
    : alertErrorRight(response.message);
  await listarUsuarios();
  newUser();
  cargarTabla();
};

const editar = async (id) => {
  const data = {
    username: $("#usuario").val(),
    password_hash: $("#clave").val(),
    rol: $("#rol").val(),
  };

  if (!returnERROR_empty(data.username.trim(), "Ingresar el usuario")) return;
  if (!returnERROR_empty(data.password_hash.trim(), "Ingresar la clave"))
    return;
  const response = await clsUsuario.putUsuario(id, data);
  $("#exampleModal").modal("hide");
  response.success
    ? alertSuccessRight(response.message)
    : alertErrorRight(response.message);
  await listarUsuarios();
  newUser();
  cargarTabla();
};

const grabar_usuario = async () => {
  const id = $("#id").val();

  if (id > 0) {
    editar(id);
  } else {
    grabar();
  }
};

//buscar usuario
$("#buscar_usuario").keyup(function () {
  const val = $(this).val();
  clearTimeout(timer);
  timer = setTimeout(async function () {
    await listarUsuarios();
    let lista = lstUsuarios.filter((item) => item.username.includes(val));
    lstUsuarios = lista;
    cargarTabla();
  }, 1000);
});

//------------- seleccion a editar -----------------------------
$("body").on("click", ".btn_edit_usu", function () {
  const info = lstUsuarios.find(
    (item) => item.id_usuario == $(this).attr("cod_edit"),
  );
  console.log(info);
  $("#id").val(info.id_usuario);
  $("#usuario").val(info.username);
  $("#clave").val(info.password_hash);
  $("#rol").val(info.rol.toUpperCase());
});

$(".new-usu").click(function () {
  grabar_usuario();
});

$(document).ready(async function () {
  await listarUsuarios();
  cargarTabla();
  num_carrito();
});

import { Ajax } from "../../services/ajax.js";
import { evironmentUse, saveAuth, saveUser } from "../../services/config.js";
import { alertErrorRight, alertSuccessRight } from "../swAlert.js";

const ajax = new Ajax();

const auth = async () => {
  const check = $("#save_usu").prop("checked");

  const data = {
    username: $("#usu").val(),
    clave: $("#pass").val(),
  };

  if (data.username == "") {
    alertErrorRight("Ingresar el usuario");
  } else if (data.clave == "") {
    alertErrorRight("Ingresar la contraseña");
  } else {
    try {
      const authLogin = await ajax.ajaxSubmitPOST(evironmentUse.login, data);
      if (authLogin.success == true) {
        console.log(authLogin);
        alertSuccessRight(authLogin.message);
        if (check) {
          saveUser(data.username);
        }
        await saveAuth(authLogin.usuario.id_usuario).then(() => {
          setTimeout(() => {
            window.location.replace("page-libros");
          }, 2000);
        });
      }
    } catch (error) {
      alertErrorRight(error.responseJSON.message);
    }
  }
};

$(".btn_login").click(function () {
  auth();
});

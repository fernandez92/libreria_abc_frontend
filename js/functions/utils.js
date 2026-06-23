import { alertErrorRight } from "../swAlert.js";

export function returnERROR_general(message) {
  return alertErrorRight(message);
}

export function returnERROR_empty(value, message) {
  if (!value) {
    alertErrorRight(message);
    return false;
  }
  return true;
}

//llenado de tablas
export async function table_build(
  class_tbody,
  data,
  nameFields,
  id_principal,
  class_btn_edit,
) {
  if ($(class_tbody).length > 0) {
    let vl = "";
    const filas = data.map(async (cli, index) => {
      vl += `<tr> <td class='num_item_td'>${index + 1}</td>`;

      nameFields.forEach((element) => {
        vl += `
         <td>${cli[element] ?? ""}</td>
         `;
      });

      vl += ` 
                       <td scope="col">
                        <button type="button" cod_edit="${cli[id_principal]}" class="btn btn-edit ${class_btn_edit}" data-bs-toggle="modal"
                         data-bs-target="#exampleModal">
                        <i class="fa-solid fa-pen"></i>
                        </button>              
                        </td>
                    </tr>   
                    `;
    });

    $(class_tbody).html(vl);
  } else {
    console.log("El tbody indicado no existe.");
  }
}

//send request

export async function responseProccess() {}

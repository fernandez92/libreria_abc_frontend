import { ServicioVenta } from "../../services/services.venta.js";
import { alertErrorRight, alertSuccessRight } from "../swAlert.js";
import { num_carrito } from "./productos.js";

const clsVenta = new ServicioVenta();

localStorage.setItem("usuarioID", "1");

const grabar_venta = async () => {
  const id_cliente = $("#cliente").attr("cod_sel");

  let items = JSON.parse(localStorage.getItem("carrito"));
  let detalle_venta = [];

  if (Array.isArray(items)) {
    if (items.length > 0) {
      items.map((item) => {
        detalle_venta.push({
          cantidad: item.cantidad,
          precio_unitario: item.precio_unitario,
          producto_id: {
            producto_id: item.id_libro,
          },
        });
      });
    }
  }

  if (id_cliente > 0) {
    const dataBodyVenta = {
      venta: {
        forma_de_pago: $("#medio_de_pago").val(),
        numero: "1",
        serie: $("#serie").val(),
        tipo_documento: $("#tipo_documento").val(),
        total: $(".total").html(),
        cliente_id: { cliente_id: id_cliente },
        usuario_id: {
          id_usuario: localStorage.getItem("usuarioID"),
        },
      },
      detalles: detalle_venta,
    };

    await clsVenta.postVenta(dataBodyVenta).then((resp) => {
      if (resp.success) {
        $("#exampleModal").modal("hide");

        if (resp.success == true) {
          alertSuccessRight(resp.message);
          localStorage.setItem("carrito", "");
          window.location.href = "./page-libros";
        } else {
          alertErrorRight(resp.message);
        }
      }
    });
  } else {
    alertErrorRight("Seleccionar el cliente.");
  }
};

$(".save_sale").click(() => {
  grabar_venta();
  num_carrito();
});

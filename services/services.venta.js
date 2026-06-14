import { Ajax } from "./ajax.js";

export class ServicioVenta extends Ajax {
  ajax;
  constructor() {
    super();
  }

  async postVenta(dataRequest) {
    return await this.ajaxSubmitPOST(
      this.urlBase.venta + "/procesar",
      dataRequest,
    );
  }
}

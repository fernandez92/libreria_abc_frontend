import { Ajax } from "./ajax.js";

export class ServicioProductos extends Ajax {
  ajax;
  constructor() {
    super();
  }

  async getProductos() {
    return await this.ajaxSubmitGET(this.urlBase.productos);
  }

  async postLibros(data) {
    return await this.ajaxSubmitPOST(this.urlBase.productos, data);
  }
}

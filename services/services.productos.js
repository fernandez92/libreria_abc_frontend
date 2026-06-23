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

  async putLibros(id, data) {
    return await this.ajaxSubmitPUT(this.urlBase.productos + "/" + id, data);
  }
}

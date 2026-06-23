import { Ajax } from "./ajax.js";

export class ServicioClientes extends Ajax {
  ajax;
  constructor() {
    super();
  }

  async getClientes() {
    return await this.ajaxSubmitGET(this.urlBase.clientes);
  }

  async postCliente(data) {
    return await this.ajaxSubmitPOST(this.urlBase.clientes, data);
  }

  async putCliente(data, id) {
    return await this.ajaxSubmitPUT(this.urlBase.clientes + "/" + id, data);
  }
}

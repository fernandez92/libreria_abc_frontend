import { Ajax } from "./ajax.js";

export class ServicioUsuario extends Ajax {
  ajax;
  constructor() {
    super();
  }

  async getUsuarios() {
    return await this.ajaxSubmitGET(this.urlBase.usuarios);
  }

  async postUsuarios(data) {
    return await this.ajaxSubmitPOST(this.urlBase.usuarios, data);
  }

  async putUsuario(id, data) {
    return await this.ajaxSubmitPUT(this.urlBase.usuarios + "/" + id, data);
  }
}

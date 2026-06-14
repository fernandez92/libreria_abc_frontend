import { Ajax } from "./ajax.js";

export class ServicioCategoria extends Ajax {
  ajax;
  constructor() {
    super();
  }

  async getCategorias() {
    return await this.ajaxSubmitGET(this.urlBase.categorias);
  }
}

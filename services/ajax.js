import { evironmentUse } from "./config.js";
export class Ajax {
  urlBase;

  constructor() {
    this.urlBase = evironmentUse;
  }

  ajaxSubmitPOST = async (path, data) => {
    return await $.ajax({
      url: this.urlBase.link + path,
      type: "POST",
      contentType: "application/json",
      dataType: "json",
      data: JSON.stringify(data),

      success: async function (resp) {
        if (resp) {
          return resp;
        }
      },
      error: function (error) {
        console.log(error);
        return [];
      },
    });
  };

  ajaxSubmitPUT = async (path, data) => {
    return await $.ajax({
      url: this.urlBase.link + path,
      type: "PUT",
      contentType: "application/json",
      dataType: "json",
      data: JSON.stringify(data),

      success: async function (resp) {
        if (resp) {
          return resp;
        }
      },
      error: function (error) {
        console.log(error);
        return [];
      },
    });
  };

  ajaxSubmitGET = async (path, data) => {
    return await $.ajax({
      url: this.urlBase.link + path,
      type: "GET",

      success: async function (resp) {
        if (resp) {
          return resp;
        }
      },
      error: function (error) {
        console.log(error);
        return [];
      },
    });
  };
}

import { closeAuth, verifyAuth } from "../services/config.js";

$(".item_menu_exit").click(() => {
  closeAuth();
  setTimeout(() => {
    window.location.replace("login");
  }, 300);
});

$(document).ready(function () {
  verifyAuth();
});

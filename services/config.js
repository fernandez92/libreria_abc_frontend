const evironment = {
  test: {
    link: "./services/test/",
    categorias: "categorias.json",
    productos: "productos.json",
  },
  prod: {
    link: "http://localhost:8080/api/",
    categorias: "categorias",
    productos: "productos",
    clientes: "clientes",
    venta: "ventas",
    usuarios: "usuarios",
    login: "auth/login",
  },
};

export const evironmentUse = evironment.prod;

const authVerify = () => {
  return localStorage.getItem("codAuth") ?? "";
};

export const saveAuth = async (val) => {
  return localStorage.setItem("codAuth", val);
};

export const saveUser = (val) => {
  return localStorage.setItem("userAuth", val);
};

export const getUser = (val) => {
  return localStorage.getItem("userAuth");
};

export const closeAuth = () => {
  localStorage.setItem("codAuth", "");
  localStorage.removeItem("codAuth");
};

const loading = () => {
  $(".content").hide();

  let opt = new URLSearchParams(window.location.search).get("opt");

  if (!opt) {
    opt = window.location.pathname.split("/").pop();
  }

  let vl = 400;
  if (opt != "login") {
    vl = 80;
  }

  setTimeout(() => {
    $(".loading").addClass("fade-out");
    $("body").removeClass("loading");
    $(".content").show();
  }, vl);
};

export const verifyAuth = () => {
  const verify = authVerify();
  loading();
  let opt = new URLSearchParams(window.location.search).get("opt");

  if (!opt) {
    opt = window.location.pathname.split("/").pop();
  }

  if (opt == "login") {
    if (verify != "") {
      window.location.replace("page-libros");
    } else {
      $("#usu").val(getUser());
      $("#save_usu").prop("checked", true);
    }
  } else {
    if (verify == "") {
      window.location.replace("login");
    }
  }
};

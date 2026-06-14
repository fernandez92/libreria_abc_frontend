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
  },
};

export const evironmentUse = evironment.prod;

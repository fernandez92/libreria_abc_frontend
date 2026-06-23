<div class="row justify-content-center mant-libros" style="margin-top:70px;">


    <div class="col-lg-11 title-page">
        <h3>Libros</h3>
        <label>gestión de libros</label>

        <button type="button" class="btn btn-primary btn_new btn-new_libro " data-bs-toggle="modal"
            data-bs-target="#exampleModal">
            <i class="fa-solid fa-plus"></i> nuevo libro
        </button>

    </div>

    <div class="col-11 box_filter_new">

        <div class="col-lg-4 col-md-6 col-sm-12 control-search">
            <div class="input-group mb-3">
                <span class="input-group-text" id="basic-addon1"><i class="fa-solid fa-magnifying-glass"></i></span>
                <input type="text" id="buscar_libro" class="form-control search_control" placeholder="Buscar libro..."
                    aria-label="Buscar">
            </div>
        </div>

    </div>



    <div class="col-11 m-3 content-table">

        <table class="table tbl-libs">
            <thead>
                <tr>
                    <th scope="col">#</th>
                    <th scope="col">Categoria</th>
                    <th scope="col">Nombre</th>
                    <th scope="col">Descripción</th>
                    <th scope="col">Portada</th>
                    <th scope="col">Precio</th>
                    <th scope="col">Stock actual</th>
                    <th scope="col">Stock minimo</th>

                    <th scope="col"></th>


                </tr>
            </thead>
            <tbody>


            </tbody>
        </table>

    </div>

</div>





<!--modal-->

<div class="modal fade" id="exampleModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel"
    aria-hidden="true">
    <div class="modal-dialog modal-lg" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="exampleModalLabel">Libros</h5>
                <button type="button" class="close" data-bs-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">&times;</span>
                </button>
            </div>


            <div class="modal-body">


                <div class="row">


                    <div style="width:100%;height:20px;"></div>
                    <div class="col-lg-12 col-md-6 col-sm-12">
                        Categoria:
                    </div>
                    <div class="col-lg-12 col-md-6 col-sm-12">
                        <select name="categoria" id="categoria" class="form-control" cod_sel="0">
                        </select>
                        <input type="hidden" name="id" id="id" value="0">
                    </div>



                    <div style="width:100%;height:20px;"></div>
                    <div class="col-lg-12 col-md-6 col-sm-12">
                        Nombre:
                    </div>
                    <div class="col-lg-12 col-md-6 col-sm-12">
                        <input type="text" name="nombre" id="nombre" class="form-control" cod_sel="0">
                    </div>


                    <div style="width:100%;height:20px;"></div>
                    <div class="col-lg-12 col-md-6 col-sm-12">
                        Descripción:
                    </div>
                    <div class="col-lg-12 col-md-6 col-sm-12">
                        <input type="text" name="descripcion" id="descripcion" class="form-control" cod_sel="0">
                    </div>


                    <div style="width:100%;height:20px;"></div>
                    <div class="col-lg-2 col-md-6 col-sm-12">
                        Precio:
                    </div>
                    <div class="col-lg-2 col-md-6 col-sm-12">
                        <input type="number" name="precio" id="precio" class="form-control" cod_sel="0">
                    </div>


                    <div class="col-lg-2 col-md-6 col-sm-12">
                        Stock inicial:
                    </div>
                    <div class="col-lg-2 col-md-6 col-sm-12">
                        <input type="number" name="stock" id="stock" class="form-control" cod_sel="0">
                    </div>
                    <div style="width:100%;height:20px;"></div>

                    <div class="col-lg-2 col-md-6 col-sm-12">
                        Stock minimo:
                    </div>
                    <div class="col-lg-2 col-md-6 col-sm-12">
                        <input type="number" name="stock_minimo" id="stock_minimo" class="form-control" cod_sel="0">
                    </div>


                    <div style="width:100%;height:20px;"></div>
                    <div class="col-lg-12 col-md-6 col-sm-12">
                        link foto portada:
                    </div>
                    <div class="link_portada"></div>
                    <div class="col-lg-12 col-md-6 col-sm-12">
                        <input type="text" name="portada" id="portada" class="form-control" cod_sel="0">
                    </div>





                </div>


            </div>


            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                <button type="button" class="btn btn-primary new-book">Grabar</button>
            </div>
        </div>
    </div>
</div>

<!--modal-->
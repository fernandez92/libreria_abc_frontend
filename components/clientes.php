<div class="row justify-content-center" style="margin-top:70px;">


    <div class="col-lg-11 title-page">
        <h3>Clientes</h3>
        <label>gestión de clientes</label>

        <button type="button" class="btn btn-primary btn_new btn-new_cli " data-bs-toggle="modal"
            data-bs-target="#exampleModal">
            <i class="fa-solid fa-plus"></i> nuevo cliente
        </button>

    </div>

    <div class="col-11 box_filter_new">

        <div class="col-lg-4 col-md-6 col-sm-12 control-search">
            <div class="input-group mb-3">
                <span class="input-group-text" id="basic-addon1"><i class="fa-solid fa-magnifying-glass"></i></span>
                <input type="text" class="form-control search_control" placeholder="Buscar cliente..."
                    aria-label="Buscar">
            </div>
        </div>

    </div>

    <div class="col-11 m-3 content-table">

        <table class="table tbl-clis">
            <thead>
                <tr>
                    <th scope="col">#</th>
                    <th scope="col">Nombres</th>
                    <th scope="col">Nro. doc.</th>
                    <th scope="col">Dirección</th>
                    <th scope="col">Teléfono</th>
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
    <div class="modal-dialog modal-lg modal-dialog-centered" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="exampleModalLabel">Cliente</h5>
                <button type="button" class="close" data-bs-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">&times;</span>
                </button>
            </div>


            <div class="modal-body">


                <div class="row">


                    <div class="col-lg-4 col-md-6 col-sm-12 cont-input">
                        <p class="title_control_form"> Nro. documento :</p>
                        <input type="hidden" name="id" id="id" value="0">
                        <input type="number" name="nrodoc" id="nrodoc" class="form-control" cod_sel="0"
                            placeholder="Ej. 12345678">
                    </div>


                    <div class="col-lg-8 col-md-6 col-sm-12 cont-input">
                        <p class="title_control_form"> Nombres :</p>
                        <input type="text" name="nombres" id="nombres" class="form-control" cod_sel="0"
                            placeholder="Ej. Juan Diaz">
                    </div>



                    <div class="col-lg-4 col-md-6 col-sm-12 cont-input">
                        <p class="title_control_form"> Teléfono :</p>
                        <input type="number" name="telefono" id="telefono" class="form-control" cod_sel="0"
                            placeholder="Ej. 987654321">
                    </div>


                    <div class="col-lg-8 col-md-6 col-sm-12 cont-input">
                        <p class="title_control_form"> Dirección :</p>
                        <input type="text" name="direccion" id="direccion" class="form-control" cod_sel="0"
                            placeholder="Ej. Lima">
                    </div>


                </div>


            </div>


            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                <button type="button" class="btn btn-primary new-cli">Grabar cliente</button>
            </div>
        </div>
    </div>
</div>

<!--modal-->
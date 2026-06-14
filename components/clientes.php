<div class="row justify-content-center" style="margin-top:70px;">

    <div class="col-11">
        <button type="button" class="btn btn-primary btn-new_cli " data-bs-toggle="modal"
            data-bs-target="#exampleModal">
            <i class="fa-solid fa-plus"></i> nuevo cliente
        </button>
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
    <div class="modal-dialog modal-lg" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="exampleModalLabel">Cliente</h5>
                <button type="button" class="close" data-bs-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">&times;</span>
                </button>
            </div>


            <div class="modal-body">


                <div class="row">


                    <div style="width:100%;height:20px;"></div>
                    <div class="col-lg-12 col-md-6 col-sm-12">
                        Nro. documento :
                    </div>
                    <div class="col-lg-12 col-md-6 col-sm-12">
                        <input type="hidden" name="id" id="id" value="0">
                        <input type="number" name="nrodoc" id="nrodoc" class="form-control" cod_sel="0">
                    </div>


                    <div style="width:100%;height:20px;"></div>
                    <div class="col-lg-12 col-md-6 col-sm-12">
                        Nombres :
                    </div>
                    <div class="col-lg-12 col-md-6 col-sm-12">
                        <input type="text" name="nombres" id="nombres" class="form-control" cod_sel="0">
                    </div>

                    <div style="width:100%;height:20px;"></div>
                    <div class="col-lg-12 col-md-6 col-sm-12">
                        Telefono :
                    </div>
                    <div class="col-lg-12 col-md-6 col-sm-12">
                        <input type="text" name="telefono" id="telefono" class="form-control" cod_sel="0">
                    </div>


                    <div style="width:100%;height:20px;"></div>
                    <div class="col-lg-12 col-md-6 col-sm-12">
                        Dirección :
                    </div>
                    <div class="col-lg-12 col-md-6 col-sm-12">
                        <input type="text" name="direccion" id="direccion" class="form-control" cod_sel="0">
                    </div>


                </div>


            </div>


            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                <button type="button" class="btn btn-primary new-cli">Grabar</button>
            </div>
        </div>
    </div>
</div>

<!--modal-->
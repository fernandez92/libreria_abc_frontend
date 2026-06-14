<div class="row justify-content-center" style="margin-top:70px;">

    <div class="col-11">
        <button type="button" class="btn btn-primary btn-new_cli " data-bs-toggle="modal"
            data-bs-target="#exampleModal">
            <i class="fa-solid fa-plus"></i> nuevo usuario
        </button>
    </div>

    <div class="col-11 m-3 content-table">

        <table class="table tbl-usus">
            <thead>
                <tr>
                    <th scope="col">#</th>
                    <th scope="col">Usuario</th>
                    <th scope="col">Rol</th>
                    <th scope="col">Clave</th>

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
                <h5 class="modal-title" id="exampleModalLabel">Usuario</h5>
                <button type="button" class="close" data-bs-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">&times;</span>
                </button>
            </div>


            <div class="modal-body">


                <div class="row">





                    <div style="width:100%;height:20px;"></div>
                    <div class="col-lg-12 col-md-6 col-sm-12">
                        Nombre de usuario :
                    </div>
                    <div class="col-lg-12 col-md-6 col-sm-12">
                        <input type="text" name="usuario" id="usuario" class="form-control" cod_sel="0">
                    </div>

                    <div style="width:100%;height:20px;"></div>
                    <div class="col-lg-12 col-md-6 col-sm-12">
                        Clave :
                    </div>
                    <div class="col-lg-12 col-md-6 col-sm-12">
                        <input type="password" name="clave" id="clave" class="form-control" cod_sel="0">
                    </div>


                    <div style="width:100%;height:20px;"></div>
                    <div class="col-lg-12 col-md-6 col-sm-12">
                        Rol :
                    </div>
                    <div class="col-lg-12 col-md-6 col-sm-12">
                        <select name="rol" id="rol" class="form-control" cod_sel="0">
                            <option value="ADMIN">ADMIN</option>
                        </select>
                    </div>


                </div>


            </div>


            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                <button type="button" class="btn btn-primary new-usu">Grabar</button>
            </div>
        </div>
    </div>
</div>

<!--modal-->
<div class="row justify-content-center" style="margin-top:70px;">


    <div class="col-lg-11 title-page">
        <h3>Usuarios</h3>
        <label>gestión de usuarios</label>

        <button type="button" class="btn btn-primary btn_new btn-new_cli " data-bs-toggle="modal"
            data-bs-target="#exampleModal">
            <i class="fa-solid fa-plus"></i> nuevo usuario
        </button>

    </div>


    <div class="col-11 box_filter_new">

        <div class="col-lg-4 col-md-6 col-sm-12 control-search">
            <div class="input-group mb-3">
                <span class="input-group-text" id="basic-addon1"><i class="fa-solid fa-magnifying-glass"></i></span>
                <input type="text" id="buscar_usuario" class="form-control search_control"
                    placeholder="Buscar usuario..." aria-label="Buscar">
            </div>
        </div>

    </div>



    <div class="col-11 m-3 content-table">

        <table class="table tbl-usus">
            <thead>
                <tr>
                    <th>#</th>
                    <th>Usuario</th>
                    <th>Rol</th>
                    <th>Clave</th>
                    <th></th>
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
                <h5 class="modal-title" id="exampleModalLabel">Usuario</h5>
                <button type="button" class="close" data-bs-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">&times;</span>
                </button>
            </div>


            <div class="modal-body">


                <div class="row">




                    <div class="col-lg-6 col-md-6 col-sm-12 cont-input">
                        <p class="title_control_form"> Nombre de usuario :</p>
                        <input type="hidden" name="id" id="id" value="0">
                        <input type="text" name="usuario" id="usuario" class="form-control" cod_sel="0"
                            placeholder="admin">
                    </div>



                    <div class="col-lg-6 col-md-6 col-sm-12 cont-input">
                        <p class="title_control_form"> Clave :</p>
                        <input type="password" name="clave" id="clave" class="form-control" cod_sel="0"
                            placeholder="******">
                    </div>




                    <div class="col-lg-6 col-md-6 col-sm-12 cont-input">
                        <p class="title_control_form"> Rol :</p>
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
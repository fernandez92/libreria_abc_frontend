<div class="row cont-car">

    <div class="col-lg-9 col-md-6 col-sm-12 lista_carrito">

    </div>

    <div class="col-lg-3 col-md-6 col-sm-12 totals">

        <div class="item_totals"><b>Op. gravada :</b> S/ <label class="stotal">0.00</label></div>
        <div class="item_totals"><b>I.G.V. :</b> S/ <label class="igv">0.00</label></div>
        <div class="item_totals"><b>Total :</b> S/ <label class="total">0.00</label></div>


        <button type="button" class="btn_pay" data-bs-toggle="modal" data-bs-target="#exampleModal">
            <i class="fa-solid fa-circle-dollar-to-slot"></i> &nbsp; Procesar pago
        </button>


    </div>

</div>


<!--modal-->

<div class="modal fade" id="exampleModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel"
    aria-hidden="true">
    <div class="modal-dialog modal-lg" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="exampleModalLabel">Procesar pago</h5>
                <button type="button" class="close" data-bs-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">&times;</span>
                </button>
            </div>


            <div class="modal-body">


                <div class="row">

                    <div class="col-lg-6 col-md-6 col-sm-12">
                        Tipo documento:
                    </div>
                    <div class="col-lg-6 col-md-6 col-sm-12">
                        <select name="tipo_documento" id="tipo_documento" class="form-control">
                            <option value="TICKET">TICKET</option>
                            <option value="BOLETA">BOLETA</option>
                            <option value="FACTURA">FACTURA</option>

                        </select>
                    </div>
                    <div style="width:100%;height:20px;"></div>

                    <div class="col-lg-6 col-md-6 col-sm-12">
                        Serie:
                    </div>
                    <div class="col-lg-6 col-md-6 col-sm-12 serie_doc">
                        <select name="serie" id="serie" class="form-control">
                            <option value="TK01">TK01
                    </div>
                    </select>
                </div>
                <div style="width:100%;height:20px;"></div>

                <div class="col-lg-6 col-md-6 col-sm-12">
                    Medio de pago:
                </div>
                <div class="col-lg-6 col-md-6 col-sm-12">
                    <select name="medio_de_pago" id="medio_de_pago" class="form-control">
                        <option value="EFECTIVO">EFECTIVO</option>
                        <option value="TRAJETA">TRAJETA</option>
                        <option value="YAPE">YAPE</option>
                        <option value="PLIN">PLIN</option>

                    </select>
                </div>

                <div style="width:100%;height:20px;"></div>

                <div class="col-lg-12 col-md-6 col-sm-12">
                    Cliente :
                </div>
                <div class="col-lg-12 col-md-6 col-sm-12">
                    <input type="text" name="cliente" id="cliente" class="form-control" cod_sel="0">
                    <div class="cli_list">

                    </div>
                </div>




            </div>


        </div>


        <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
            <button type="button" class="btn btn-primary save_sale">Grabar</button>
        </div>
    </div>
</div>
</div>

<!--modal-->
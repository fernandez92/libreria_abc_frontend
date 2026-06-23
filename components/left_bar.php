<div class="left_bar">

    <div class="title_left_bar">
        Libreria ABC
    </div>


    <div class="items_menu">

        <div
            class="item_menu <?php if(isset($_GET['page']) && ($_GET['page']=="libros" || $_GET['page']=="carrito")){echo "active_item_menu";}?> ">
            <a href="./page-libros"> <i class="fa-solid fa-book "></i>&nbsp; Catalogo de libros</a>
        </div>

        <div class="item_menu <?php if(isset($_GET['page']) && $_GET['page']=="clientes"){echo "active_item_menu";}?> ">
            <a href="./page-clientes"><i class="fa-solid fa-person"></i>&nbsp; Clientes</a>
        </div>

        <div class="item_menu <?php if(isset($_GET['page']) && $_GET['page']=="usuarios"){echo "active_item_menu";}?> ">
            <a href="./page-usuarios"> <i class="fa-solid fa-user"></i>&nbsp; Usuarios</a>
        </div>

        <div class="item_menu <?php if(isset($_GET['page']) && $_GET['page']=="libro"){echo "active_item_menu";}?> ">
            <a href="./page-libro"> <i class="fa-solid fa-book-open"></i>&nbsp; Libros</a>
        </div>








    </div>

    <div class="item_menu_exit " style="bottom:0px !important;">
        <a href="./page-libro"> <i class="fa-solid fa-arrow-right-from-bracket"></i>&nbsp; Salir</a>
    </div>
</div>
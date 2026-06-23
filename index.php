<?php
session_start();
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Libreria ABC</title>
    <link href="assets/css/bootstrap.min.css" rel="stylesheet">
    <link href="assets/css/my_style.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
    <link rel="icon" type="image/x-icon" href="./assets/img/logo.ico">
</head>

<body style="background-color:#eeeeee;">

    <div class="loading">

        <div class="info_loading">
            <img src="assets/img/logo.png" style="width:90px;height:130px;">
            <div class="loading-container">
                <div class="loader"></div>
                <p>Cargando...</p>
            </div>
        </div>

    </div>

    <div class="content fade-page">

        <?php
         $method= $_SERVER['REQUEST_METHOD'];
     if($method=="GET")
                    {
                        $opt=$_GET['opt']??"";
                         if(isset($opt))
                            {
                          
                          if($opt=="login")
                            {
                                 include_once './components/login.php';
                            }
                            }
                    }
    ?>




        <?php
 $method= $_SERVER['REQUEST_METHOD'];
 if($method=="GET")
                    {
                        $opt=$_GET['opt']??"";
                         if(isset($opt))
                            {
                          
                          if($opt=="page")
                            {


        ?>

        <div class="row">

            <div class="col-lg-2 col-sm-0 menu-left">
                <?php include_once './components/left_bar.php' ?>
            </div>




            <div class="col-lg-10 col-sm-12 content-pages">

                <?php include_once './components/top_bar.php' ?>



                <?php
                  $method= $_SERVER['REQUEST_METHOD'];

                    if($method=="GET")
                    {
                        $opt=$_GET['opt']??"";
                         if(isset($opt))
                            {
                          
                          if($opt=="page")
                            {
                               
                                $page=$_GET['page'];
                                 if(isset($page))
                                    {
                                        if(!empty($page))
                                            {
                                                if($page=="libros")
                                                    {
                                                    include_once './components/libros_categorias.php';
                                                    }
                                                else if ($page=="carrito")
                                                    {
                                                        include_once './components/carrito_compra.php';
                                                    }

                                                    else if ($page=="clientes")
                                                    {
                                                        include_once './components/clientes.php';
                                                    }

                                                     else if ($page=="usuarios")
                                                    {
                                                        include_once './components/usuarios.php';
                                                    }

                                                    else if ($page=="libro")
                                                    {
                                                
                                                        include_once './components/libros.php';
                                                    }
                                            }
                                            else{
                                                 header("location: index.php");
                                            }
                                    }
                                    else{
                                        header("location: index.php");
                                    }
                            }
                            
                            }
                    }
                
                ?>





            </div>

        </div>
        <?php
                            }
                            
                            }
                    }
?>



    </div>


    <script src="js/bootstrap.bundle.min.js"></script>
    <script src="js/jquery-3.7.1.min.js"></script>
    <script src="js/fontawesome.min.js"></script>
    <script src="js/sweetalert2@11.js"></script>







    <?php
                  $method= $_SERVER['REQUEST_METHOD'];

                    if($method=="GET")
                    {
                        $opt=$_GET['opt']??"";
                         if(isset($opt))
                            {
                           
                          if($opt=="page")
                            {
                               
                                $page=$_GET['page'];
                                 if(isset($page))
                                    {
                                        
                                        if(!empty($page))
                                            {
                                                ?>
    <script src="js/functions/categorias.js" type="module"></script>
    <?php
                                                if($page=="libros")
                                                    {
                                                    ?>
    <script src="js/functions/productos.js" type="module"></script>
    <?php
                                                    }
                                                else if ($page=="carrito")
                                                    {
                                                        ?>
    <script src="js/functions/carrito.js" type="module"></script>
    <script src="js/functions/clientes.js" type="module"></script>
    <script src="js/functions/venta.js" type="module"></script>
    <?php
                                                    }
                                                    else if($page=="clientes")
                                                        {?>
    <script src="js/functions/clientes.js" type="module"></script>
    <?php }
    else if ($page=="usuarios") {
        ?>
    <script src="js/functions/usuarios.js" type="module"></script>
    <?php 
    }
else if ($page=="libro") {
    ?>
    <script src="js/functions/productos.js" type="module"></script>
    <?php
}



                                            }
                                            
                                    }

                              
                                     
                            }
                        else{
                            ?>
    <script src="js/functions/login.js" type="module"></script>
    <?php
                        }
 

                            
                            }
                    }
                
                ?>

    <script src="js/verify.js" type="module"></script>



</body>


</html>
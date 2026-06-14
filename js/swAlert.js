export const alertSuccessRight = (title) => {
  Swal.fire({
    position: "top-end",
    icon: "success",
    title: title,
    showConfirmButton: false,
    timerProgressBar: true,
    timer: 1500,
  });
};

export const alertErrorRight = (title) => {
  Swal.fire({
    position: "top-end",
    icon: "error",
    title: title,
    showConfirmButton: false,
    timerProgressBar: true,
    timer: 1500,
  });
};

export const alertSuccessRight = (title) => {
  Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    background: "#ccffac",
    timerProgressBar: true,
    timer: 1500,
    didOpen: (toast) => {
      toast.onmouseenter = Swal.stopTimer;
      toast.onmouseleave = Swal.resumeTimer;
    },
  }).fire({
    icon: "success",
    title: title,
  });
};

export const alertErrorRight = (title) => {
  Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    background: "#f39191",
    timerProgressBar: true,
    timer: 1500,
    didOpen: (toast) => {
      toast.onmouseenter = Swal.stopTimer;
      toast.onmouseleave = Swal.resumeTimer;
    },
  }).fire({
    icon: "error",
    title: title,
  });
};

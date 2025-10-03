// Bài 1: Tổng điểm bóng rổ
let diemSo = [12, 8, 15, 20, 5, 18, 22, 10, 7, 14];
let tong = 0;
for (let i = 0; i < diemSo.length; i++) {
  tong += diemSo[i];
}
console.log("Tổng điểm đội bóng: " + tong);
if (tong > 100) {
  console.log("Đội thắng!");
}
// Bài 2: Bảng cửu chương siêu anh hùng
let i = 1;
while (i <= 10) {
  console.log(`Siêu anh hùng đánh bại ${7}x${i} kẻ xấu!`);
  i++;
}
// Bài 3: Đếm ngược phóng tên lửa
let dem = 10;
do {
  console.log("Đếm ngược: " + dem);
  dem--;
} while (dem >= 0);
console.log("Phóng!");
// Bài 4: Tìm kho báu trong hang động
for (let cap = 1; cap <= 20; cap++) {
  if (cap === 13) {
    console.log("Tìm thấy kho báu ở cấp " + cap + "!");
    break;
  }
}
// Bài 5: Tính lãi kép ngân hàng
let soTienVay;
do {
  soTienVay = Number(prompt("Nhập số tiền vay (100 < x < 1000):"));
} while (isNaN(soTienVay) || soTienVay <= 100 || soTienVay >= 1000);

let laiSuat = 0.05;
let soDu = soTienVay;
let nam = 1;
while (nam <= 10) {
  soDu = soDu * (1 + laiSuat);
  console.log(`Năm ${nam}: Số dư = ${soDu.toFixed(2)} USD`);
  if (soDu >= 2 * soTienVay) {
    console.log("Số dư đã vượt gấp đôi số tiền vay, dừng lại.");
    break;
  }
  nam++;
}
// Bài 6: Vẽ tam giác sao
for (let dong = 1; dong <= 5; dong++) {
  let sao = "";
  for (let j = 1; j <= dong; j++) {
    sao += "*";
  }
  console.log(sao);
}
// Bài 7: Kiểm tra số nguyên tố
function laSoNguyenTo(n) {
  if (n < 2) return false;
  for (let k = 2; k <= Math.sqrt(n); k++) {
    if (n % k === 0) {
      return false;
    }
  }
  return true;
}

console.log("Các số nguyên tố từ 2 đến 100:");
for (let n = 2; n <= 100; n++) {
  if (laSoNguyenTo(n)) {
    console.log(n);
  }
}
// Bài 8: Phân tích dữ liệu bầu cử
let phieuBau = [
  { ungCuVien: "A", soPhieu: 50 },
  { ungCuVien: "B", soPhieu: 30 },
  { ungCuVien: "C", soPhieu: 20 },
];

let tongPhieu = 0;
for (let phieu of phieuBau) {
  tongPhieu += phieu.soPhieu;
}

console.log("Tổng số phiếu: " + tongPhieu);

for (let index in phieuBau) {
  console.log(
    `Ứng cử viên ${phieuBau[index].ungCuVien} có ${phieuBau[index].soPhieu} phiếu`
  );
}

class SinhVien {
    constructor(maSV, hoTen, ngaySinh, lop, gpa) {
        this.maSV = maSV;
        this.hoTen = hoTen;
        this.ngaySinh = ngaySinh;
        this.lop = lop;
        this.gpa = gpa;
    }

    capNhat(hoTen, ngaySinh, lop, gpa) {
        this.hoTen = hoTen;
        this.ngaySinh = ngaySinh;
        this.lop = lop;
        this.gpa = gpa;
    }
}

let danhSachSV = [];
let maDangSua = null;

function themHoacCapNhat() {
    let maSV = document.getElementById("maSV").value;
    let hoTen = document.getElementById("hoTen").value;
    let ngaySinh = document.getElementById("ngaySinh").value;
    let lop = document.getElementById("lop").value;
    let gpa = document.getElementById("gpa").value;

    if (!maSV || !hoTen) {
        alert("Vui lòng nhập mã SV và họ tên");
        return;
    }

    if (maDangSua === null) {
        let sv = new SinhVien(maSV, hoTen, ngaySinh, lop, gpa);
        danhSachSV.push(sv);
    } else {
        let sv = danhSachSV.find(s => s.maSV === maDangSua);
        sv.capNhat(hoTen, ngaySinh, lop, gpa);
        maDangSua = null;
    }

    resetForm();
    hienThiDanhSach();
}

function hienThiDanhSach() {
    let tbody = document.getElementById("bangSinhVien");
    tbody.innerHTML = "";

    danhSachSV.forEach(sv => {
        tbody.innerHTML += `
            <tr>
                <td>${sv.maSV}</td>
                <td>${sv.hoTen}</td>
                <td>${sv.ngaySinh}</td>
                <td>${sv.lop}</td>
                <td>${sv.gpa}</td>
                <td>
                    <button onclick="suaSinhVien('${sv.maSV}')">Sửa</button>
                    <button onclick="xoaSinhVien('${sv.maSV}')">Xoá</button>
                </td>
            </tr>
        `;
    });
}

function suaSinhVien(maSV) {
    let sv = danhSachSV.find(s => s.maSV === maSV);

    document.getElementById("maSV").value = sv.maSV;
    document.getElementById("hoTen").value = sv.hoTen;
    document.getElementById("ngaySinh").value = sv.ngaySinh;
    document.getElementById("lop").value = sv.lop;
    document.getElementById("gpa").value = sv.gpa;

    document.getElementById("maSV").disabled = true;
    maDangSua = maSV;
}

function resetForm() {
    document.getElementById("maSV").value = "";
    document.getElementById("hoTen").value = "";
    document.getElementById("ngaySinh").value = "";
    document.getElementById("lop").value = "";
    document.getElementById("gpa").value = "";
    document.getElementById("maSV").disabled = false;
}

function xoaSinhVien(maSV) {
    if (!confirm("Bạn có chắc muốn xoá sinh viên này không?")) {
        return;
    }

    danhSachSV = danhSachSV.filter(sv => sv.maSV !== maSV);

    if (maDangSua === maSV) {
        resetForm();
        maDangSua = null;
    }

    hienThiDanhSach();
}
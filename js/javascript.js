const products = [
    {
        id: "mnq-xh02",
        name: "MNQ-XH02 Caoren (Tào Nhân)",
        category: "mnq",
        thumbnail: "mnq-xh02 (4).png",
        images: ["mnq-xh02 (1).png", "mnq-xh02 (2).png", "mnq-xh02 (3).png"],
        price: 2750000,
        desc: "Mô hình siêu chi tiết MNQ-XH02 Caoren (Tào Nhân) tỉ lệ 1/72 từ hãng Motor Nuclear, nổi bật với hệ thống khung xương hợp kim kim loại, giáp màu vàng-trắng sang trọng và khả năng biến hình thành dạng Phượng Hoàng cực đỉnh."
    },
    {
        id: "mnq-xh07",
        name: "MNQ-XH07 Ngưu Ma Vương",
        category: "mnq",
        thumbnail: "mnq-xh07 (4).png",
        images: ["mnq-xh07 (1).png", "mnq-xh07(2).png", "mnq-xh07 (3).png"],
        price: 9800000,
        desc: "Siêu phẩm đỉnh cao MNQ-XH07 Bull Demon King (Ngưu Ma Vương) tỷ lệ 1/72 từ hãng Motor Nuclear. Mô hình sở hữu chiều cao vượt trội lên tới 35cm, nặng trĩu với khung xương hợp kim diecast, giáp sơn giả kim loại siêu chi tiết cùng hệ thống vũ khí rìu chiến khổng lồ cực kỳ uy mãnh."
    },
    {
        id: "mnq-xh09x",
        name: "MNQ-XH09X Guan Yu (Quan Vũ)",
        category: "mnq",
        thumbnail: "mnq-xh09x (1).png",
        images: ["mnq-xh09x (2).png", "mnq-xh09x (3).png", "mnq-xh09x (4).png"],
        price: 9350000,
        desc: "Siêu phẩm MNQ-XH09X Guan Yu (Quan Vũ) tỉ lệ 1/72 từ hãng Motor Nuclear. Phiên bản Deluxe sở hữu thiết kế oai nghiêm với tông màu xanh đặc trưng, khung xương hợp kim (Diecast) nặng tay, trang bị Thanh Long Yển Nguyệt Đao huyền thoại và đi kèm chiến mã Xích Thố hoành tráng."
    },
    {
        id: "mnp-xh03",
        name: "MNP-XH03 Ao Bing (Ngao Bính)",
        category: "mnp",
        thumbnail: "mnp-xh03 (4).png",
        images: ["mnp-xh03 (1).png", "mnp-xh03 (2).png", "mnp-xh03 (3).png"],
        price: 720000,
        desc: "Mô hình nhựa lắp ráp MNP-XH03 Ao Bing (Ao Bính) tỷ lệ 1/72 từ Motor Nuclear. Sản phẩm bao gồm body chiến tướng với giáp xanh trắng, khung xương nhựa giả kim loại cứng cáp và đi kèm một con rồng Thanh Long khổng lồ siêu hoành tráng."
    },
    {
        id: "mnq-xh01",
        name: "MNQ-XH01 Baiqi (Bạch Khởi)",
        category: "mnq",
        thumbnail: "mnq-xh01 (1).png",
        images: ["mnq-xh01 (2).png", "mnq-xh01 (3).png", "mnq-xh01 (4).png"],
        price: 2650000,
        desc: "Mô hình lắp ráp cao cấp MNQ-XH01 Baiqi (Bạch Khởi) tỉ lệ 1/72 từ hãng Motor Nuclear, sở hữu khung xương kim loại (Diecast) siêu chi tiết và hệ thống hiệu ứng cánh, vũ khí cực kỳ hầm hố."
    },
    {
        id: "mnp-xh04",
        name: "MNP-XH04 Nezha (Na Tra)",
        category: "mnp",
        thumbnail: "mnp-xh04 (4).png",
        images: ["mnp-xh04 (1).png", "mnp-xh04 (2).png", "mnp-xh04 (3).png"],
        price: 720000,
        desc: "Mô hình nhựa lắp ráp MNP-XH04 Nezha (Na Tra) tỷ lệ 1/72 từ hãng Motor Nuclear. Mẫu model kit cực hot sở hữu tông màu đỏ đặc trưng, trang bị vòng càn khôn, hỗn thiên lăng, và đặc biệt có hiệu ứng dạng 6 tay (Lục Tý Chiến Thần) siêu ngầu."
    },
    {
        id: "mnp-xh05",
        name: "MNP-XH05 Zhao Yun (Triệu Vân)",
        category: "mnp",
        thumbnail: "mnp-xh05 (4).png",
        images: ["mnp-xh05 (1).png", "mnp-xh05 (2).png", "mnp-xh05 (3).png"],
        price: 950000,
        desc: "Mô hình nhựa lắp ráp MNP-XH05 Zhao Yun (Triệu Vân) tỷ lệ 1/72 từ Motor Nuclear. Phiên bản chiến tướng huyền thoại sở hữu giáp bạc-xanh dương uy dũng, hệ thống vũ khí trường thương, và đặc biệt đi kèm chiến mã Bạch Long Câu có thể biến hình."
    },
    {
        id: "mnp-xh14",
        name: "MNP-XH14 Mo Li Qing (Ma Lễ Thanh)",
        category: "mnp",
        thumbnail: "mnp-xh14 (4).png",
        images: ["mnp-xh14 (1).png", "mnp-xh14 (2).png", "mnp-xh14 (3).png"],
        price: 950000,
        desc: "Mô hình nhựa lắp ráp MNP-XH14 Mo Li Qing (Ma Lễ Thanh) tỷ lệ 1/72 từ hãng Motor Nuclear. Thiết kế mang đậm phong cách thần thoại với giáp trụ oai nghiêm, sở hữu món bảo pháp Thanh Phong Bảo Kiếm khổng lồ cùng hiệu ứng năng lượng cực kỳ bắt mắt."
    },
    {
        id: "mnpq-xh04",
        name: "MNPQ-XH04 Gan Jiang (Tinh Tú Địa Cầu)",
        category: "mnpq",
        thumbnail: "mnpq-xh04 (4).png",
        images: ["mnpq-xh04 (1).png", "mnpq-xh04 (2).png", "mnpq-xh04 (3).png"],
        price: 300000,
        desc: "Mô hình MNPQ-XH04 Gan Jiang (Can Tương) phiên bản chibi đặc biệt từ Motor Nuclear. Bộ giáp phối màu vàng đen cực kỳ sang trọng, đôi cánh rộng màu đỏ rực rỡ và thanh đại kiếm hoành tráng."
    },
    {
        id: "dung-cu",
        name: "Bộ Dụng Cụ Lắp Ráp Mô Hình Hobby Set 10",
        category: "dungcu",
        thumbnail: "dungcu (4).png",
        images: ["dung-cu (2).png", "dung-cu (3).png"],
        price: 95000,
        desc: "Bộ dụng cụ nhập môn hoàn hảo gồm 10 món cơ bản dành cho người mới bắt đầu chơi mô hình, bao gồm: kìm cắt chuyên dụng, dao gọt border, nhíp gắp, các thanh dũa nhám phẳng mịn và cây tách chi tiết."
    }
];

const CATEGORY_LABELS = {
    mnq: "Metal Build (MNQ Series)",
    mnp: "Plastic Kit (MNP Series)",
    mnpq: "Chibi SD (MNPQ Series)",
    dungcu: "Dụng Cụ Hỗ Trợ"
};
function dinhDangGia(soTien) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(soTien);
}
function toDamTuKhoa(chuoiGoc, tuKhoa) {
    if (!tuKhoa) return chuoiGoc;
    const chuoiAnToan = tuKhoa.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const bieuThuc = new RegExp(`(${chuoiAnToan})`, 'gi');
    return chuoiGoc.replace(bieuThuc, '<mark>$1</mark>');
}
function thayAnhChinh(duongDanAnh) {
    const khungAnh = document.getElementById('main-img');
    if (khungAnh) khungAnh.src = duongDanAnh;
}
function getCart() {
    try {
        return JSON.parse(localStorage.getItem('cart')) || [];
    } catch {
        return [];
    }
}
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}
function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const badge = document.querySelector('.cart-count');
    if (badge) badge.innerText = count;
}
function addToCart(productId) {
    let cart = getCart();
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            thumbnail: product.thumbnail,
            quantity: 1
        });
    }
    saveCart(cart);
    updateCartCount();
    alert(`🎉 TDSTORE: Đã thêm thành công ${thongTinSp.name} vào giỏ hàng!`);
}
function updateQty(viTri, luongThayDoi) {
    let gioHang = getCart();
    gioHang[viTri].quantity += luongThayDoi;
    if (gioHang[viTri].quantity < 1) gioHang[viTri].quantity = 1;
    saveCart(gioHang);
    renderCart();
}
function removeItem(viTri) {
    let gioHang = getCart();
    gioHang.splice(viTri, 1);
    saveCart(gioHang);
    renderCart();
}
function initSearch() {
    const thanhNhap = document.getElementById('search-input');
    const hopGoiY = document.getElementById('search-suggestions');
    const nutTimKiem = document.getElementById('search-btn');
    if (!thanhNhap || !hopGoiY) return;
    let viTriChon = -1;
    function chuyenTrangTimKiem(tuKhoaTim) {
        if (!tuKhoaTim.trim()) return;
        window.location.href = `sanpham.html?search=${encodeURIComponent(tuKhoaTim.trim())}`;
    }
    thanhNhap.addEventListener('input', () => {
        const noiDungNhap = thanhNhap.value.trim().toLowerCase();
        viTriChon = -1;
        if (noiDungNhap.length < 1) {
            hopGoiY.classList.remove('show');
            return;
        }
        const danhSachGoiY = products.filter(p =>
            p.name.toLowerCase().includes(noiDungNhap) ||
            CATEGORY_LABELS[p.category]?.toLowerCase().includes(noiDungNhap)
        ).slice(0, 6);
        if (danhSachGoiY.length === 0) {
            hopGoiY.innerHTML = `<div class="td-suggest-empty"><i class="bi bi-search me-2"></i>Không thấy kết quả tại TDSTORE cho "<b>${noiDungNhap}</b>"</div>`;
        } else {
            const chuoiHtmlGoiY = danhSachGoiY.map((p, i) => `
                <a href="sanpham.html?id=${p.id}" class="td-suggest-card" data-index="${i}">
                    <img src="img/${p.thumbnail}" alt="${p.name}">
                    <div class="td-suggest-panel">
                        <div class="td-suggest-title">${toDamTuKhoa(p.name, noiDungNhap)}</div>
                        <div class="td-suggest-price">${dinhDangGia(p.price)}</div>
                        <div class="td-suggest-meta">${CATEGORY_LABELS[p.category] || p.category}</div>
                    </div>
                </a>`).join('');
            hopGoiY.innerHTML = `
                <div class="td-suggest-header"><i class="bi bi-stars me-1"></i>GỢI Ý TỪ TDSTORE</div>
                ${chuoiHtmlGoiY}
                <div class="td-suggest-footer" id="suggestion-search-all">
                    <i class="bi bi-search"></i> Xem tất cả sản phẩm cho "<b>${noiDungNhap}</b>"
                </div>`;
            document.getElementById('suggestion-search-all')?.addEventListener('click', () => chuyenTrangTimKiem(thanhNhap.value));
        }
        hopGoiY.classList.add('show');
    });
    thanhNhap.addEventListener('keydown', (e) => {
        const mangTheGoiY = hopGoiY.querySelectorAll('.td-suggest-card');
        if (!hopGoiY.classList.contains('show')) return;
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            viTriChon = Math.min(viTriChon + 1, mangTheGoiY.length - 1);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            viTriChon = Math.max(viTriChon - 1, -1);
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (viTriChon >= 0 && mangTheGoiY[viTriChon]) {
                mangTheGoiY[viTriChon].click();
            } else {
                chuyenTrangTimKiem(thanhNhap.value);
            }
        }
        mangTheGoiY.forEach((the, i) => the.classList.toggle('active', i === viTriChon));
    });
    document.addEventListener('click', (e) => {
        if (!thanhNhap.contains(e.target) && !hopGoiY.contains(e.target)) {
            hopGoiY.classList.remove('show');
        }
    });
    nutTimKiem?.addEventListener('click', () => chuyenTrangTimKiem(thanhNhap.value));
}
function renderHome() {
    const trangHienTai = window.location.pathname.split("/").pop();
    if (trangHienTai !== "index.html" && trangHienTai !== "") return;
    const vungChuaSp = document.getElementById('product-list');
    if (!vungChuaSp) return;
    const dsTrangChu = products.slice(0, 8);
    vungChuaSp.innerHTML = dsTrangChu.map(p => `
        <div class="col-lg-3 col-md-4 col-sm-6 mb-4">
            <div class="td-item-box h-100 border p-2 rounded shadow-sm bg-white">
                <a href="sanpham.html?id=${p.id}" class="text-decoration-none text-dark d-block mb-2">
                    <img src="img/${p.thumbnail}" class="img-fluid w-100 mb-2" style="height:200px;object-fit:contain;" loading="lazy" alt="${p.name}">
                    <h6 class="td-text-limit fw-bold text-secondary">${p.name}</h6>
                    <p class="td-product-price text-danger fw-bold m-0">${dinhDangGia(p.price)}</p>
                </a>
                <button class="btn btn-primary text-white w-100 fw-bold border-0 mt-auto" onclick="addToCart('${p.id}')">MUA NGAY</button>
            </div>
        </div>`).join('');
}
function renderProductsPage() {
    const vungChuaSp = document.getElementById('product-list');
    if (!vungChuaSp) return;
    const BoLocUrl = new URLSearchParams(window.location.search);
    const maSpYeuCau = BoLocUrl.get('id');
    const danhMucLoc = BoLocUrl.get('cat');
    const tuKhoaTimKiem = BoLocUrl.get('search');
    const khungTieuDe = document.querySelector('.td-section-heading h3');
    if (maSpYeuCau) {
        const sanPhamTimThay = products.find(p => p.id === maSpYeuCau);
        if (!sanPhamTimThay) {
            vungChuaSp.innerHTML = `<div class="col-12 text-center py-5"><h4>Không tìm thấy sản phẩm tại hệ thống TDSTORE</h4></div>`;
            return;
        }
        if (khungTieuDe) khungTieuDe.innerText = "CHI TIẾT MÔ HÌNH";
        vungChuaSp.innerHTML = `
            <div class="col-lg-6">
                <div class="bg-white p-3 rounded shadow-sm border">
                    <img src="img/${sanPhamTimThay.thumbnail}" class="img-fluid w-100 mb-3" id="main-img" style="height:450px;object-fit:contain;" alt="${sanPhamTimThay.name}">
                    <div class="d-flex gap-2 flex-wrap">
                        ${sanPhamTimThay.images.map(img => `<img src="img/${img}" width="80" class="border rounded cursor-pointer p-1" onclick="thayAnhChinh('img/${img}')" alt="detail">`).join('')}
                    </div>
                </div>
            </div>
            <div class="col-lg-6">
                <div class="bg-white p-4 rounded shadow-sm border h-100">
                    <h2 class="fw-bold mb-3 text-dark">${sanPhamTimThay.name}</h2>
                    <h3 class="text-danger fw-bold mb-4">${dinhDangGia(sanPhamTimThay.price)}</h3>
                    <p class="text-muted" style="line-height: 1.7; font-size:15px;">${sanPhamTimThay.desc}</p>
                    <button onclick="addToCart('${sanPhamTimThay.id}')" class="btn btn-primary text-white fw-bold w-100 mt-4 py-2 border-0 shadow-sm">MUA NGAY</button>
                </div>
            </div>
            <div class="col-12 mt-5">
                <h4 class="fw-bold border-bottom pb-2 mb-4 text-secondary">MÔ HÌNH CÙNG PHÂN KHÚC</h4>
                <div class="row g-4" id="related-products"></div>
            </div>`;
        renderRelated(sanPhamTimThay.category, sanPhamTimThay.id);
        return;
    }
    let mảngHienThi = [...products];
    if (tuKhoaTimKiem) {
        const chuoiChuan = tuKhoaTimKiem.toLowerCase();
        mảngHienThi = products.filter(p => p.name.toLowerCase().includes(chuoiChuan) || CATEGORY_LABELS[p.category]?.toLowerCase().includes(chuoiChuan));
        if (khungTieuDe) khungTieuDe.innerText = `KẾT QUẢ TÌM KIẾM: "${tuKhoaTimKiem}"`;
    } else if (danhMucLoc) {
        mảngHienThi = products.filter(p => p.category === danhMucLoc);
        if (khungTieuDe) khungTieuDe.innerText = `DANH MỤC: ${CATEGORY_LABELS[danhMucLoc]?.toUpperCase() || danhMucLoc.toUpperCase()}`;
    } else {
        if (khungTieuDe) khungTieuDe.innerText = "DANH SÁCH MÔ HÌNH HIỆN CÓ";
    }
    if (mảngHienThi.length === 0) {
        vungChuaSp.innerHTML = `<div class="col-12 text-center py-5"><h4 class="text-muted">Không tìm thấy sản phẩm nào phù hợp</h4></div>`;
    } else {
        vungChuaSp.innerHTML = mảngHienThi.map(p => `
            <div class="col-lg-3 col-md-4 col-sm-6 mb-4">
                <div class="td-item-box h-100 border p-2 rounded shadow-sm bg-white">
                    <a href="sanpham.html?id=${p.id}" class="text-decoration-none text-dark d-block mb-2">
                        <img src="img/${p.thumbnail}" class="img-fluid w-100 mb-2" style="height:200px;object-fit:contain;" alt="${p.name}">
                        <h6 class="fw-bold td-text-limit text-secondary">${p.name}</h6>
                        <div class="td-product-price text-danger fw-bold m-0">${dinhDangGia(p.price)}</div>
                    </a>
                    <button onclick="addToCart('${p.id}')" class="btn btn-primary text-white fw-bold w-100 border-0 mt-auto">MUA NGAY</button>
                </div>
            </div>`).join('');
    }
}
function renderRelated(maDanhMuc, idHienTai) {
    const vungLienQuan = document.getElementById('related-products');
    if (!vungLienQuan) return;
    const dsTuongTu = products.filter(p => p.category === maDanhMuc && p.id !== idHienTai).slice(0, 4);
    vungLienQuan.innerHTML = dsTuongTu.map(p => `
        <div class="col-lg-3 col-md-4 col-sm-6">
            <div class="td-item-box h-100 border p-2 rounded shadow-sm bg-white">
                <a href="sanpham.html?id=${p.id}" class="text-decoration-none text-dark d-block mb-2">
                    <img src="img/${p.thumbnail}" class="img-fluid w-100 mb-2" style="height:180px;object-fit:contain;" alt="${p.name}">
                    <h6 class="fw-bold td-text-limit text-secondary">${p.name}</h6>
                    <div class="td-product-price text-danger fw-bold m-0">${dinhDangGia(p.price)}</div>
                </a>
                <button onclick="addToCart('${p.id}')" class="btn btn-primary text-white fw-bold w-100 border-0 mt-auto">MUA NGAY</button>
            </div>
        </div>`).join('');
}
function renderCart() {
    const bangChua = document.getElementById('cart-items');
    if (!bangChua) return; 
    const danhSachMua = getCart();
    if (danhSachMua.length === 0) {
        bangChua.innerHTML = `<tr><td colspan="6" class="text-center py-5 text-muted fw-bold">Hiện tại giỏ hàng đang trống.</td></tr>`;
        const vungTongTien = document.getElementById('total-price');
        if (vungTongTien) vungTongTien.innerText = '0đ';
        return;
    }
    let tongHoaDon = 0; 
    bangChua.innerHTML = danhSachMua.map((sanPham, i) => {
        const thanhTienSp = sanPham.price * sanPham.quantity; 
        tongHoaDon += thanhTienSp; 
        return `
            <tr>
                <td class="align-middle fw-bold text-dark">${sanPham.name}</td>
                <td class="align-middle"><img src="img/${sanPham.thumbnail}" width="55" class="border rounded p-1 bg-light" alt="${sanPham.name}"></td>
                <td class="align-middle text-secondary">${dinhDangGia(sanPham.price)}</td>
                <td class="align-middle">
                    <div class="d-flex align-items-center">
                        <button class="btn btn-sm btn-outline-secondary px-2" onclick="updateQty(${i}, -1)">-</button>
                        <span class="mx-3 fw-bold">${sanPham.quantity}</span>
                        <button class="btn btn-sm btn-outline-secondary px-2" onclick="updateQty(${i}, 1)">+</button>
                    </div>
                </td>
                <td class="align-middle text-danger fw-bold">${dinhDangGia(thanhTienSp)}</td>
                <td class="align-middle">
                    <button class="btn btn-outline-danger btn-sm border-0" onclick="removeItem(${i})">
                        <i class="bi bi-trash-fill"></i>
                    </button>
                </td>
            </tr>`;
    }).join('');
    const vungTongTien = document.getElementById('total-price');
    if (vungTongTien) vungTongTien.innerText = dinhDangGia(tongHoaDon);
    updateCartCount();
}
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();     
    initSearch();           
    renderHome();           
    renderProductsPage();   
    renderCart();          
});
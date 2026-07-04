// Global State & Core Persistence System untuk Post IG
let posts = JSON.parse(localStorage.getItem('faisdobleng_igposts')) || [];
let uploadedBase64Image = "";

document.addEventListener("DOMContentLoaded", () => {
    // Render daftar post saat halaman pertama kali dimuat
    renderPosts();
});

// Mobile Responsive Navbar Controller (Menu Garis Tiga)
function toggleMenu() {
    const menu = document.getElementById('instructions-menu');
    if (menu) menu.classList.toggle('active');
}

// Image Conversion to String Handler (Base64 Binary Stream DataURL)
// (Menggunakan metode persis dari struktur JS Anda)
const imgInput = document.getElementById('post-image');
if(imgInput) {
    imgInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                uploadedBase64Image = event.target.result;
                document.getElementById('image-preview').src = uploadedBase64Image;
                document.getElementById('image-preview-container').style.display = 'block';
            };
            reader.readAsDataURL(file);
        }
    });
}

// Fungsi Submit dan Simpan Data Post IG
function savePost(e) {
    e.preventDefault();
    
    const pName = document.getElementById('post-username').value.trim();
    const pCaption = document.getElementById('post-caption').value.trim();
    const pLikes = document.getElementById('post-likes').value;
    const pComments = document.getElementById('post-comments').value;
    const pShares = document.getElementById('post-shares').value;

    // Membentuk objek data persis seperti logika produk Anda sebelumnya
    const newPost = {
        id: 'IG-' + new Date().getTime(),
        username: pName,
        caption: pCaption,
        likes: pLikes,
        comments: pComments,
        shares: pShares,
        image: uploadedBase64Image || 'https://via.placeholder.com/400'
    };

    // Menambah data baru ke urutan paling atas
    posts.unshift(newPost);
    localStorage.setItem('faisdobleng_igposts', JSON.stringify(posts));

    // Reset Form
    document.getElementById('upload-form').reset();
    uploadedBase64Image = "";
    document.getElementById('image-preview-container').style.display = 'none';

    // Perbarui Tampilan
    renderPosts();
    alert("Postingan IG berhasil dibuat secara instan!");
}

// User-Facing Dynamic Content Renderer (Versi Tampilan Instagram)
function renderPosts() {
    const listContainer = document.getElementById('post-list');
    if (!listContainer) return;
    listContainer.innerHTML = "";

    if (posts.length === 0) {
        listContainer.innerHTML = `<p style="text-align:center; color:#888; padding:40px 0;">Belum ada postingan yang di-generate. Silakan buat di atas.</p>`;
        return;
    }

    posts.forEach((p) => {
        // Pembuatan Elemen Kartu Postingan IG
        const card = document.createElement('div');
        card.className = 'ig-card';
        card.innerHTML = `
            <div class="ig-header">
                <i class="fas fa-user-circle"></i> <strong>${p.username}</strong>
            </div>
            
            <img src="${p.image}" alt="Foto Postingan">
            
            <div class="ig-body">
                <div class="ig-actions">
                    <i class="far fa-heart"></i>
                    <i class="far fa-comment"></i>
                    <i class="far fa-paper-plane"></i>
                </div>
                
                <div class="ig-likes">
                    <strong>${parseInt(p.likes).toLocaleString('id-ID')} suka</strong>
                </div>
                
                <div class="ig-caption">
                    <strong>${p.username}</strong> ${p.caption}
                </div>
                
                <div class="ig-comments">
                    Lihat semua ${parseInt(p.comments).toLocaleString('id-ID')} komentar
                </div>
                
                <div class="ig-shares">
                    <i class="fas fa-retweet"></i> ${parseInt(p.shares).toLocaleString('id-ID')} kali dibagikan
                </div>
            </div>
            
            <button class="delete-btn" onclick="deletePost('${p.id}')">
                <i class="fas fa-trash"></i> Hapus Postingan Ini
            </button>
        `;
        listContainer.appendChild(card);
    });
}

// Logika Hapus Permanen
function deletePost(id) {
    if (confirm("Apakah Anda yakin ingin menghapus postingan ini?")) {
        posts = posts.filter(p => p.id != id);
        localStorage.setItem('faisdobleng_igposts', JSON.stringify(posts));
        renderPosts();
    }
}

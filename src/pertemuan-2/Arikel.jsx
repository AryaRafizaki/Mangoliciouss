export default function Artikel(){
    return (
        <div>
           <Judul/>
           <Gambar/>
           <Isi/>
           <Sumber/>
        </div>
    )
}

function Judul(){
    return(
        <h2>Produk Organik Bayi Semakin Populer</h2>
    )
}

function Gambar(){
    return(
        <img src="img/lucu.jpg" class="img" alt="logo" />
    )
}

function Isi(){
    return(
        <div>
            <p>Produk organik untuk bayi semakin diminati karena dianggap lebih aman dan sehat. 
                Dibuat tanpa bahan kimia berbahaya seperti pewarna sintetis, parfum buatan, dan pengawet berbasis bahan kimia, produk ini membantu mengurangi risiko iritasi dan alergi pada kulit bayi yang sensitif. 
                 Dengan semakin banyaknya pilihan produk organik bersertifikat, orang tua kini dapat memberikan perlindungan terbaik bagi bayi mereka sekaligus berkontribusi dalam menjaga kelestarian lingkungan.</p>
            <p>
            Selain manfaat kesehatan, produk organik juga lebih ramah lingkungan karena diproduksi tanpa bahan kimia yang dapat mencemari tanah dan air. 
            Tren gaya hidup sehat serta rekomendasi dari para ahli turut mendorong orang tua untuk beralih ke produk organik. 
            Dengan semakin banyaknya pilihan produk organik bersertifikat, orang tua kini dapat memberikan perlindungan terbaik bagi bayi mereka sekaligus berkontribusi dalam menjaga kelestarian lingkungan.
            </p>
        </div>
    )
}

function Sumber(){
    return(
        <p>Sumber: Majalah Kesehatan Anak, 2024</p>
    );
}

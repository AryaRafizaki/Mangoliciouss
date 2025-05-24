export default function ListProduk() {
    return (
        <div>
            <h1>Daftar Produk</h1>
            <div>
                <div className="card7"><ProdukItem name="Minyak Telon" price={21000} src="/img/Minyak.jpg" alt="logo"/></div>
                <div className="card8"><ProdukItem name="Bubur" price={60000} src="/img/bubur.jpg" /></div>
                <div className="card9"><ProdukItem name="Sabun" price={20000} src="/img/sabun.jpg" /></div>
                <div className="card99"><ProdukItem name="Popok Bayi" price={100000} src="/img/popok.jpg" /></div>
            </div>
        </div>
    );
}

function ProdukItem({name, price, src}) {
    return (
        <div className="border p-2 rounded-lg shadow-md">
            <ProdukDetail name={name} />
            <ProdukGambar src={src} />
            <ProdukHarga price={price} />
        </div>
    );
}

function ProdukGambar({ src }) {
    return <img src={src} alt="Produk"/>;
}

function ProdukDetail({ name }) {
    return <h2 >{name}</h2>;
}

function ProdukHarga({ price }) {
    return <p>Rp {price.toLocaleString()}</p>;
}

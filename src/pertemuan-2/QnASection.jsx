export default function QnASection(){
    return (
        <div>
             <h3 className="card3">QnA</h3>
           <QnA1/>
           <QnA2/>
           <QnA3/>
           <QnA4/>
        </div>
    )
}

function QnA1(){
    return(
        <div className="card3">
      <p>
        <strong>Apa yang dimaksud dengan produk organik untuk bayi?</strong>
      </p>
      <ul>
        <p>
        Produk organik untuk bayi adalah produk yang dibuat dari bahan alami tanpa tambahan bahan kimia sintetis, 
        seperti pestisida, paraben, pewarna buatan, dan pengawet berbasis bahan kimia
        </p>
      </ul>
    </div>
    )
}

function QnA2(){
    return(
        <div className="card4">
      <p>
        <strong>Apakah makanan organik lebih baik untuk bayi?</strong>
      </p>
      <ul>
        <p>
        Makanan organik lebih alami dan mengandung lebih banyak nutrisi dibandingkan makanan konvensional karena 
        tidak mengandung bahan tambahan atau pengawet buatan yang bisa berdampak negatif bagi kesehatan bayi.
        </p>
      </ul>
    </div>
    )
}

function QnA3(){
    return(
        <div className="card5">
      <p>
        <strong>Apakah produk organik lebih mahal dibandingkan produk biasa?</strong>
      </p>
      <ul>
        <p>
        Ya, biasanya produk organik memiliki harga lebih tinggi karena proses produksinya lebih alami dan tidak 
        menggunakan bahan kimia sintetis. Namun, banyak orang tua merasa harga tersebut sebanding dengan manfaat 
        yang diberikan.
        </p>
      </ul>
    </div>
    )
}

function QnA4(){
    return(
        <div className="card6">
      <p>
        <strong>Produk organik apa saja yang umum digunakan untuk bayi?</strong>
      </p>
      <ul>
        <p>
        Beberapa contoh produk organik yang populer adalah makanan bayi, pakaian dari bahan katun organik, 
        produk perawatan kulit seperti sabun dan lotion, serta popok kain ramah lingkungan.
        </p>
      </ul>
    </div>
    )
}
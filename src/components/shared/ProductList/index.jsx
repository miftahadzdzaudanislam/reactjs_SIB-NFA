const ProductList = () => {
    return (
        <>
            <section className="py-5 text-center container" id='book'>
                <div className="row py-lg-5">
                <div className="col-lg-6 col-md-8 mx-auto">
                    <h1 className="fw-light">Best Selling Book</h1>
                    <p className="lead text-body-secondary">
                    Temukan kisah penuh makna dalam buku pilihan terbaik kami. 
                    Dari perjalanan hidup, perjuangan, hingga inspirasi setiap halaman 
                    menghadirkan cerita yang tak terlupakan.
                    </p>
                    <p className='gap-2 d-md-flex justify-content-md-center'>
                    <a href="#" className="btn btn-primary my-2">View</a>
                    <a href="#" className="btn btn-secondary my-2">Other Book</a>
                    </p>
                </div>
                </div>
            </section>

            <div className="album py-5 bg-body-tertiary">
                <div className="container">
                    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
                        
                        <div className="col">
                            <div className="card shadow-sm">
                                <img src="./img/books/laut_bercerita.jpg" alt="Laut Bercerita" />
                                <div className="card-body">
                                    <p className="card-text text-start">
                                        Kisah Biru Laut dan kawan-kawan aktivis dalam gelombang Reformasi 1998. 
                                        Sebuah perjalanan tentang persahabatan, pengorbanan, dan pencarian keadilan.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Details</button>
                                        </div>
                                        <small className="text-body-secondary">Leila Chudori</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="card shadow-sm">
                                <img src="./img/books/berani_untuk_tidak_disukai.jpg" alt="Berani Untuk Tidak Disukai" />
                                <div className="card-body">
                                    <p className="card-text text-start">
                                        Sebuah dialog filosofis yang mengajarkan bagaimana menemukan kebebasan, kebahagiaan, dan keberanian untuk menjalani hidup sesuai diri sendiri.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Details</button>
                                        </div>
                                        <small className="text-body-secondary">Ichiro Kishimi & Fumitake Koga</small>
                                    </div>
                                </div>
                        </div>
                        </div>

                        <div className="col">
                            <div className="card shadow-sm">
                                <img src="./img/books/bulan.jpg" alt="Bulan" />
                                <div className="card-body">
                                    <p className="card-text text-start">
                                        Petualangan Seli, Raib, dan Ali berlanjut ke klan Matahari. Dalam perjalanan penuh misteri ini, mereka menghadapi tantangan baru, rahasia besar, dan persahabatan yang semakin erat.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Details</button>
                                        </div>
                                        <small className="text-body-secondary">Tere Liye</small>
                                </div>
                                </div>
                        </div>
                        </div>

                        <div className="col">
                            <div className="card shadow-sm">
                                <img src="./img/books/filosofi_teras.jpg" alt="Filosofi Teras" />
                                <div className="card-body">
                                    <p className="card-text text-start">
                                        Mengenalkan filsafat Stoa sebagai panduan hidup modern untuk mengelola emosi, menghadapi masalah, dan meraih ketenangan batin.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Details</button>
                                        </div>
                                        <small className="text-body-secondary">Henry Manampiring</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="card shadow-sm">
                                <img src="./img/books/hujan.jpg" alt="Hujan" />
                                <div className="card-body">
                                    <p className="card-text text-start">
                                        Kisah Lail yang kehilangan segalanya akibat bencana, lalu menemukan arti cinta, persahabatan, dan melepaskan.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Details</button>
                                        </div>
                                        <small className="text-body-secondary">Tere Liye</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="card shadow-sm">
                                <img src="./img/books/seporsi_mie_ayam.jpg" alt="Seporsi Mie Ayam" />
                                <div className="card-body">
                                    <p className="card-text text-start">
                                        Kumpulan cerita sederhana tentang hidup, cinta, kehilangan, dan renungan menjelang akhir.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Details</button>
                                        </div>
                                        <small className="text-body-secondary">Eka Kurniawan</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="card shadow-sm">
                                <img src="./img/books/sisi_tergelap_surga.jpg" alt="Sisi Tergelap Surga" />
                                <div className="card-body">
                                    <p className="card-text text-start">
                                        Kehidupan keras di Jakarta dari sudut para pemulung, pengamen, pekerja yang terpinggirkan. Novel ini menggambarkan harapan yang hancur dan perjuangan manusia agar tetap bertahan di sisi tergelap kota.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Details</button>
                                        </div>
                                        <small className="text-body-secondary">Brian Khrisna</small>
                                </div>
                                </div>
                        </div>
                        </div>

                        <div className="col">
                            <div className="card shadow-sm">
                                <img src="./img/books/teka-teki_rumah_aneh.jpg" alt="Teka-Teki Rumah Aneh" />
                                <div className="card-body">
                                    <p className="card-text text-start">
                                        Setelah melihat denah rumah seken di Tokyo, seorang penulis hal-hal gaib merasakan keanehan yang menumpuk: kamar tanpa jendela, ruangan rahasia, dan sejarah kelam yang menghantui. Misteri di balik “rumah aneh” itu membawa pertanyaan — benarkah rumah tersebut merupakan tempat kengerian yang selama ini tersembunyi?
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Details</button>
                                    </div>
                                    <small className="text-body-secondary">Uketsu</small>
                                </div>
                            </div>
                        </div>
                        </div>

                        <div className="col">
                            <div className="card shadow-sm">
                                <img src="./img/books/atomic_habits.jpg" alt="Atomic Habits" />
                                <div className="card-body">
                                    <p className="card-text text-start">
                                        Panduan praktis membangun kebiasaan kecil yang konsisten untuk menciptakan perubahan besar dan kesuksesan jangka panjang.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Details</button>
                                        </div>
                                        <small className="text-body-secondary">James Clear</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default ProductList;
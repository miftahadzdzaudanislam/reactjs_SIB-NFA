import './App.css'

function App() {
  return (
    <>
      <div className="container">
        {/* Navbar */}
        <header className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between py-3 mb-4 border-bottom fixed-top bg-body">
          <div className="col-md-3 mb-2 mb-md-0">
            <a href="/" className="d-inline-flex align-items-center link-body-emphasis text-decoration-none">
              <i className='fa-solid fa-book fa-2xl' style={{color: "#74C0FC"}}></i>
              <span className="ms-2 fs-4 fw-semibold">Bookstore</span>
            </a>
          </div>
          <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
            <li>
              <a href="#" className="nav-link px-2">Home</a>
            </li>
            <li>
              <a href="#book" className="nav-link px-2">Book</a>
            </li>
            <li>
              <a href="#team" className="nav-link px-2">Team</a>
            </li>
            <li>
              <a href="#contact" className="nav-link px-2">Contact</a>
            </li>
          </ul>
          <div className="col-md-3 text-end pe-5">
            <button type="button" className="btn btn-outline-primary me-2">Login</button>
            <button type="button" className="btn btn-primary">Register</button>
          </div>
        </header>
      </div>

      {/* Hero */}
      <div className="container my-5">
        <div className="row p-4 pb-0 pe-lg-0 pt-lg-5 align-items-center rounded-3 border shadow-lg"> 
          <div className="col-lg-7 p-3 p-lg-5 pt-lg-3 text-start">
            <h1 className="display-4 fw-bold lh-1 text-body-emphasis">
              Atomic Habits: Perubahan kecil yang memberikan hasil luar bias
            </h1>
            <p className="lead">
              Cara mudah dan terbukti untuk membangun kebiasaan baik dan
              menghentikan kebiasaan buruk
            </p>
            <div className="d-grid gap-2 d-md-flex justify-content-md-start mb-4 mb-lg-3">
              <button type="button" className="btn btn-primary btn-lg px-4 me-md-2 fw-bold" fdprocessedid="k3lqjg">
                Buy Now
              </button>
              <button type="button" className="btn btn-outline-secondary btn-lg px-4" fdprocessedid="alsjfi">
                Details
              </button>
            </div>
          </div>
          <div className="col-lg-4 offset-lg-1 p-0 overflow-hidden shadow-lg">
            <img className="rounded-lg-3" src="./img/books/atomic_habits.jpg" alt="" width="380" height={600}/>
          </div>
        </div>
      </div>

      {/* Album */}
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

      {/* Team */}
      <div className="container-fluid px-4 py-5" id="team">
        <h2 className="pb-2 border-bottom fw-bold">My Teams</h2>

        <div className="row row-cols-1 row-cols-lg-3 align-items-stretch g-4 py-5">

          <div className="col">
            <div className="card h-100 overflow-hidden rounded-4 shadow-lg pb-0">
              <img
                src="./img/teams/kobo.jpg"
                alt="Kobo Kanaeru"
                className="card-img-top w-100 rounded-top-4"
                style={{
                  objectFit: "cover",
                  height: "100%"
                }}
              />
              <div className="card-body d-flex flex-column p-3">
                <ul className="d-flex list-unstyled mt-auto">
                  <li className="me-auto mt-2">
                    <a
                      href="#"
                      className="text-dark text-decoration-none align-items-center"
                    >
                      <i className="fa-brands fa-instagram fa-2xl"></i>
                    </a>
                  </li>
                  <li className="d-flex align-items-center mt-1">
                    <svg
                      className="bi me-2"
                      width="1em"
                      height="1em"
                      role="img"
                      aria-label="Location"
                    >
                      <use xlinkHref="#geo-fill"></use>
                    </svg>
                    <small className="fw-semibold h6">
                      Kobo Kanaeru <br /> Product Manager
                    </small>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="card h-100 overflow-hidden rounded-4 shadow-lg pb-0">
              <img
                src="./img/teams/echi.jpg"
                alt="Kobo Kanaeru"
                className="card-img-top w-100 rounded-top-4"
                style={{
                  objectFit: "cover",
                  height: "100%"
                }}
              />
              <div className="card-body d-flex flex-column p-3">
                <ul className="d-flex list-unstyled mt-auto">
                  <li className="me-auto mt-2">
                    <a
                      href="#"
                      className="text-dark text-decoration-none align-items-center"
                    >
                      <i className="fa-brands fa-instagram fa-2xl"></i>
                    </a>
                  </li>
                  <li className="d-flex align-items-center mt-1">
                    <svg
                      className="bi me-2"
                      width="1em"
                      height="1em"
                      role="img"
                      aria-label="Location"
                    >
                      <use xlinkHref="#geo-fill"></use>
                    </svg>
                    <small className="fw-semibold h6">
                      Elaine Celestia <br /> Developer
                    </small>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="card h-100 overflow-hidden rounded-4 shadow-lg pb-0">
              <img
                src="./img/teams/zeta.jpg"
                alt="Kobo Kanaeru"
                className="card-img-top w-100 rounded-top-4"
                style={{
                  objectFit: "cover",
                  height: "100%"
                }}
              />
              <div className="card-body d-flex flex-column p-3">
                <ul className="d-flex list-unstyled mt-auto">
                  <li className="me-auto mt-2">
                    <a
                      href="#"
                      className="text-dark text-decoration-none align-items-center"
                    >
                      <i className="fa-brands fa-instagram fa-2xl"></i>
                    </a>
                  </li>
                  <li className="d-flex align-items-center mt-1">
                    <svg
                      className="bi me-2"
                      width="1em"
                      height="1em"
                      role="img"
                      aria-label="Location"
                    >
                      <use xlinkHref="#geo-fill"></use>
                    </svg>
                    <small className="fw-semibold h6">
                      Vestia Zeta <br /> Marketing
                    </small>
                  </li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Contact */}
      <div className="container py-5 bg-secondary text-light rounded-4" id="contact">
        <div className="col-md-8 mx-auto">
          <h3 className="mb-3 fw-bold">Contact Us</h3>
          <form className="needs-validation" noValidate>
            <div className="row g-3">
              <div className="col-12">
                <label htmlFor="name" className="form-label text-start d-block">
                  Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  placeholder="Your full name"
                  required
                />
                <div className="invalid-feedback">Please enter your name.</div>
              </div>
              <div className="col-12">
                <label htmlFor="email" className="form-label text-start d-block">
                  Email
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  placeholder="you@example.com"
                  required
                />
                <div className="invalid-feedback">Please enter a valid email.</div>
              </div>
              <div className="col-12">
                <label htmlFor="message" className="form-label text-start d-block">
                  Message
                </label>
                <textarea
                  className="form-control"
                  id="message"
                  rows="5"
                  placeholder="Write your message here..."
                  required
                ></textarea>
                <div className="invalid-feedback">
                  Please enter your message before sending.
                </div>
              </div>
            </div>
            <hr className="my-4" />
            <button className="w-100 btn btn-primary btn-lg" type="submit">
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <div className="container">
      <footer className="py-3 my-4">
        <ul className="nav justify-content-center border-bottom pb-3 mb-3">
          <li className="nav-item">
            <a href="#" className="nav-link px-2 text-body-secondary">Home</a>
          </li>
          <li className="nav-item">
            <a href="book" className="nav-link px-2 text-body-secondary">Books</a>
          </li>
          <li className="nav-item">
            <a href="team" className="nav-link px-2 text-body-secondary">Team</a>
          </li>
          <li className="nav-item">
            <a href="contact" className="nav-link px-2 text-body-secondary">Contact</a>
          </li>
        </ul>
        <p className="text-center text-body-secondary">© 2025 Miftah - NF Academy</p>
      </footer>
    </div>

    </>
  )
}

export default App

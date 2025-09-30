import { useState } from "react";
import books from "../../../utils/books";

const ProductList = () => {
    const [bookList, setBookList] = useState([...books]);

    // fungsi untuk menambah buku
    const addBook = () => {
        // Buku baru
        const newBook = {
            id: bookList.length + 1,
            title: "Buku Tambahan ke - " + (bookList.length + 1),
            author: "Anonymous",
            year: 2025,
            description: "Buku tambahan yang ditambahkan secara dinamis.",
            image: "https://picsum.photos/200/300?random=" + (bookList.length + 1)
        };

        // Memaba buku baru ke dalam daftar buku
        setBookList((prevBooks) => [...prevBooks, newBook]);
        alert("Buku baru telah ditambahkan!");
    }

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
                    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-2 row-cols-lg-3 g-3 g-md-4 mb-5">

                        {/* Looping data buku */}
                        {bookList.map((book) => (
                            <div className="col" key={book.id}>
                                <div className="card shadow-sm">
                                    <img src={book.image} alt={book.title} style={{ minHeight: "400px"}} />
                                    <div className="card-body">
                                        <h5 className="card-title text-start fw-bold">{book.title} ({book.year})</h5>
                                        <p className="card-text text-start">
                                            {book.description}
                                        </p>
                                        <div className="d-flex justify-content-between align-items-center">
                                            <div className="btn-group">
                                                <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                                <button type="button" className="btn btn-sm btn-outline-secondary">Details</button>
                                            </div>
                                            <small className="text-body-secondary">{book.author}</small>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>

                    {/* Tombol untuk menambah buku */}
                    <button className="btn btn-primary" onClick={addBook}>Tambah Buku</button>
                </div>
            </div>
        </>
    )
}

export default ProductList;
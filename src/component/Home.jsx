import React from 'react'
import { useState } from 'react'
import { baseUrl } from '../../axios'
import { useEffect } from 'react'
import { MdDelete } from "react-icons/md";
import { FaPen } from "react-icons/fa";

const Home = () => {

    const [bookForm, setBookForm] = useState({

        name: "",
        title: "",
        author: "",
        price: "",
        publishDate: "",
        Id: "",

    })

    const [bookList, setBookList] = useState([]);
    const [isUpdating, setIsUpdating] = useState(false)
    const [searchTerm, setSearchTerm] = useState("");
    console.log(searchTerm);
// filter book data yaha ha
    const filteredBooks = bookList.filter((book) => {
        const search = searchTerm.toLowerCase();

        return (
            book.name?.toLowerCase().includes(search) ||
            book.title?.toLowerCase().includes(search) ||
            book.author?.toLowerCase().includes(search) ||
            book.price?.toString().includes(search) ||
            book.publishDate?.includes(search)
        )
    });
    // get all book data yaha sy  a raha ha 
    const getAllBooks = async () => {
        try {
            const { data } = await baseUrl.get("/addLists");

            setBookList(data?.bookList)
            console.log("BOOKLIST", data);

        } catch (error) {
            console.log(error);

        }
    }

    useEffect(() => {
        getAllBooks()
    }, []);

    // handle Onchange yaha sy data form sy utha raha ha 
    const handleFormChange = (e) => {
        const { name, value } = e.target;

        setBookForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    }
    // handle submit data yaha sy submit hu raha ha 

    const handleSubmit = async () => {
        try {
            if (!isUpdating) {
                if (!bookForm.name || !bookForm.title || !bookForm.author || !bookForm.price || !bookForm.publishDate) {
                    alert("All Field Required")
                    return;
                }
                const { data } = await baseUrl.post("/addBook", bookForm)
                if (data?.Success) {
                    alert(data?.Message)
                    getAllBooks()
                    setBookForm({

                        name: "",
                        title: "",
                        author: "",
                        price: "",
                        publishDate: "",
                        Id: "",

                    })
                }
            } else {
                const { data } = await baseUrl.put(`/updateBook/${bookForm?.Id}`, bookForm)
                if (data?.Success) {
                    alert(data?.Message)
                    getAllBooks()
                    setBookForm({

                        name: "",
                        title: "",
                        author: "",
                        price: "",
                        publishDate: "",
                        Id: "",

                    })
                    setIsUpdating(false)
                }
            }


        } catch (error) {
            console.log(error);

        }
    }


    //  Delete handle function yaha sy delete hu raha ha data

    const handleDelete = async (id) => {
        try {
            const { data } = await baseUrl.delete(`/deleteBook/${id}`);

            if (data?.Success) {
                alert(data?.Message)
                getAllBooks()
            }
        } catch (error) {
            console.log(error);

        }
    }

    // updated handle function yaha sy updated hu raha ha data

    const handleUpdate = async (data) => {
        setBookForm({
            name: data?.name,
            title: data?.title,
            author: data?.author,
            price: data?.price,
            publishDate: data?.publishDate,
            Id: data?._id
        });
        setIsUpdating(true)
    }

    // filter book

    return (
    <div className='w-full px-3 sm:px-5 lg:px-10 min-h-[calc(100vh-60px)]'>
    
    {/* FORM SECTION */}
    <div className='w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 my-4'>

        <div className='flex flex-col gap-2'>
            <label>Book Name</label>
            <input className='w-full border border-gray-300 rounded px-2 h-9'
                name='name'
                value={bookForm?.name}
                onChange={handleFormChange}
            />
        </div>

        <div className='flex flex-col gap-2'>
            <label>Book Title</label>
            <input className='w-full border border-gray-300 rounded px-2 h-9'
                name='title'
                value={bookForm?.title}
                onChange={handleFormChange}
            />
        </div>

        <div className='flex flex-col gap-2'>
            <label>Author</label>
            <input className='w-full border border-gray-300 rounded px-2 h-9'
                name='author'
                value={bookForm?.author}
                onChange={handleFormChange}
            />
        </div>

        <div className='flex flex-col gap-2'>
            <label>Price</label>
            <input className='w-full border border-gray-300 rounded px-2 h-9'
                name='price'
                value={bookForm?.price}
                onChange={handleFormChange}
            />
        </div>

        <div className='flex flex-col gap-2'>
            <label>Date</label>
            <input type="date"
                className='w-full border border-gray-300 rounded px-2 h-9'
                name='publishDate'
                value={bookForm?.publishDate}
                onChange={handleFormChange}
            />
        </div>

    </div>

    {/* SEARCH + BUTTON */}
    <div className='w-full flex flex-col sm:flex-row gap-3 sm:justify-between sm:items-center'>

        <div className="w-full sm:w-64">
            <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                type="text"
                placeholder="Search books..."
                className="w-full h-10 px-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
            />
        </div>

        <button
            onClick={handleSubmit}
            className='bg-blue-500 text-white h-10 px-6 rounded-md w-full sm:w-auto'
        >
            SUBMIT
        </button>

    </div>

    {/* TABLE SECTION */}
    <div className='w-full mt-10 overflow-x-auto'>

        <table className='w-full min-w-[700px] bg-white divide-y divide-gray-200'>

            <thead className='bg-gray-50'>
                <tr>
                    <th className='px-4 py-3 text-left text-xs uppercase'>Book Name</th>
                    <th className='px-4 py-3 text-left text-xs uppercase'>Title</th>
                    <th className='px-4 py-3 text-left text-xs uppercase'>Author</th>
                    <th className='px-4 py-3 text-left text-xs uppercase'>Price</th>
                    <th className='px-4 py-3 text-left text-xs uppercase'>Date</th>
                    <th className='px-4 py-3 text-left text-xs uppercase'>Action</th>
                </tr>
            </thead>

            <tbody>
                {filteredBooks.map((book, index) => (
                    <tr key={index} className='hover:bg-gray-100'>

                        <td className='px-4 py-2'>{book?.name}</td>
                        <td className='px-4 py-2'>{book?.title}</td>
                        <td className='px-4 py-2'>{book?.author}</td>
                        <td className='px-4 py-2'>{book?.price}</td>
                        <td className='px-4 py-2'>{book?.publishDate?.split("T")[0]}</td>

                        <td className='px-4 py-2'>
                            <div className='flex gap-3'>

                                <div
                                    onClick={() => handleDelete(book._id)}
                                    className='h-8 w-8 flex items-center justify-center bg-red-100 text-red-600 cursor-pointer rounded'
                                >
                                    <MdDelete />
                                </div>

                                <div
                                    onClick={() => handleUpdate(book)}
                                    className='h-8 w-8 flex items-center justify-center bg-green-100 text-green-600 cursor-pointer rounded'
                                >
                                    <FaPen />
                                </div>

                            </div>
                        </td>

                    </tr>
                ))}
            </tbody>

        </table>

    </div>

</div>
    )
}

export default Home
// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { toast } from 'react-toastify';
// import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';


// const colors = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', 'red', 'pink'];

// const data = [
//     {
//         name: 'Page A',
//         uv: 4000,
//         pv: 2400,
//         amt: 2400,
//     },
//     {
//         name: 'Page B',
//         uv: 3000,
//         pv: 1398,
//         amt: 2210,
//     },
//     {
//         name: 'Page C',
//         uv: 2000,
//         pv: 9800,
//         amt: 2290,
//     },
//     {
//         name: 'Page D',
//         uv: 2780,
//         pv: 3908,
//         amt: 2000,
//     },
//     {
//         name: 'Page E',
//         uv: 1890,
//         pv: 4800,
//         amt: 2181,
//     },
//     {
//         name: 'Page F',
//         uv: 2390,
//         pv: 3800,
//         amt: 2500,
//     },
//     {
//         name: 'Page G',
//         uv: 3490,
//         pv: 4300,
//         amt: 2100,
//     },
// ];

// const getPath = (x, y, width, height) => {
//     return `M${x},${y + height}C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3}
//     ${x + width / 2}, ${y}
//     C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height} ${x + width}, ${y + height}
//     Z`;
// };

// const TriangleBar = (props) => {
//     const { fill, x, y, width, height } = props;

//     return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
// };

// const BookingPage = ({doctor}) => {
//     const [itemCard, setItemCard] = useState([]);

//     const [disabledHeartButtonIds, setDisabledHeartButtonIds] = useState(new Set());
//     const [totalBidAmount, setTotalBidAmount] = useState(0);
//     const [selectedCardId, setSelectedCardId] = useState(null);

//     const isBlogItemAdded = (blogId) => {
//         return itemCard.some(itemMarkedBlog => itemMarkedBlog.id === blogId);
//     }


//     const handleFavItem = (blog) => {
//         const isAlreadyitemMarked = itemCard.some(item => item.id === blog.id);
//         if (!isAlreadyitemMarked) {
//             setItemCard([...itemCard, blog]);
//             setDisabledHeartButtonIds(new Set(disabledHeartButtonIds).add(blog.id));
//             setSelectedCardId(blog.id);
//             setTotalBidAmount(prevTotal => prevTotal + blog.currentBidPrice);
//             toast.info('Item Added to your Favorite Lists');
//         }
//         else {
//             toast.info('Item is already in your Favorite Lists');
//         }
//     }

//     const handleItemAdd = (blog, id) => {
//         handleRemoveFromFavItem(id);
//     }

//     const handleRemoveFromFavItem = (id) => {
//         const removedBlog = itemCard.find(blog => blog.id === id);
//         if (removedBlog) {
//             setTotalBidAmount(prevTotal => prevTotal - removedBlog.currentBidPrice);
//         }

//         const remainingBookMark = itemCard.filter((mark) => mark.id !== id);
//         setItemCard(remainingBookMark);
//         const updateDisabledIds = new Set(disabledHeartButtonIds);
//         updateDisabledIds.delete(id);
//         setDisabledHeartButtonIds(updateDisabledIds);
//     }

//     const handleDeleteItem = (id) => {
//         const removedBlog = itemCard.find(blog => blog.id === id);
//         if (removedBlog) {
//             setTotalBidAmount(prevTotal => prevTotal - removedBlog.currentBidPrice);
//         }
//         const updateBookmarks = itemCard.filter((item) => item.id !== id);
//         setItemCard(updateBookmarks);
//         const updateDisabledIds = new Set(disabledHeartButtonIds);
//         updateDisabledIds.delete(id);
//         setDisabledHeartButtonIds(updateDisabledIds);
//         toast.error('Item Removed From Favorites!');
//     }


//     return (
//         <div>
//             <h3>Doctor's Fee</h3>
//             <BarChart
//                 width={500}
//                 height={300}
//                 data={data}
//                 margin={{
//                     top: 20,
//                     right: 30,
//                     left: 20,
//                     bottom: 5,
//                 }}
//             >
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="name" />
//                 <YAxis />
//                 <Bar dataKey="uv" fill="#8884d8" shape={<TriangleBar />} label={{ position: 'top' }}>
//                     {data.map((entry, index) => (
//                         <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
//                     ))}
//                 </Bar>
//                 <Tooltip />
//             </BarChart>
//             handleFavItem={handleFavItem}
//             handleItemAdd={handleItemAdd}
//             disabledHeartButtonIds={disabledHeartButtonIds}
//             selectedCardId={selectedCardId}
//             isBlogItemAdded={isBlogItemAdded}

//             <div className='right-container pb-4 rounded-3xl bg-white'>
//                 <div className='flex flex-col justify-center items-center'>
//                     <h1 className='text-3xl font-semibold mt-4 pb-6 text-[#0E2954]'>You Have not Booked any appointment yet</h1>
//                     <p className='pb-2'>Our platform connets you with varified, experienced doctrors across various specialities - all at your convenience</p>
//                     <Link to={`/appointmentList/${id}`}>
//                         <button className='btn btn-primary'>Book an appointment</button>
//                     </Link>
//                 </div>
//                 {itemCard.length === 0 ? (
//                     <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
//                         <span style={{ display: "block", width: "100%", borderBottom: "2px solid #DCE5F3", marginBottom: "8px", marginTop: "20px" }}></span>
//                         <h2 style={{ display: "flex", gap: "100px", fontSize: "20px", font: "bold", paddingTop: "30px" }}>No Favorites Yet</h2>
//                         <p style={{ paddingBottom: "30px", paddingTop: "15px", textAlign: "center", opacity: "70%" }}>Click the heart icon on any item <br></br> to add it to your favorites</p>
//                         <span style={{ display: 'block', width: '100%', borderBottom: '2px solid #DCE5F3', marginTop: '8px', marginBottom: "8px" }}></span>
//                         <h3 style={{ display: "flex", gap: "80px", fontSize: "20px", font: "bold", paddingTop: "35px" }}> <p>Total bids Amount:</p> <p>$0000</p> </h3>
//                     </div>
//                 ) : (
//                     <>
//                         {itemCard.map((marked, index) => (
//                             <div key={marked.id}
//                                 className="p-2 rounded-lg"
//                             >
//                                 <div>
//                                     {index === 0 && (
//                                         <span style={{ display: 'block', width: '100%', borderBottom: '1px solid #DCE5F3', marginBottom: '20px' }}></span>
//                                     )}
//                                     <div className='flex gap-4 w-[390px] border-b border-[#DCE5F3] px-4 py-3'>

//                                         <div className='w-20 h-20'><img className="max-w-16 max-h-16 object-contain" src={marked.image} alt={marked.title} /> </div>
//                                         <div className='flex flex-col w-96 min-w-0'>
//                                             {/* <span>{truncateTitle(marked.description)} </span> */}
//                                             <p className='break-words line-clamp-2'>{(marked.description)} </p>
//                                             <p className='mt-2'>${marked.currentBidPrice}.00 Bids: {marked.bidsCount}</p>

//                                         </div>

//                                         <div className='flex'>
//                                             <button
//                                                 onClick={() => handleDeleteItem(marked.id)}
//                                                 className=" rounded-full w-7 h-7 items-center justify-center text-xl pointer hover:bg-red-400"
//                                                 style={{ cursor: "pointer" }}
//                                             >
//                                                 X
//                                             </button>
//                                         </div>
//                                     </div>
//                                     {index !== itemCard.length - 1 || (
//                                         <>
//                                             <span style={{ display: 'block', width: '100%', borderBottom: '', marginTop: '12px' }}></span>
//                                             <p className="flex justify-around text-lg">Total Bids Amount:<span>{typeof totalBidAmount === 'number' ? `$${totalBidAmount.toLocaleString()}` : 'loading'}.00</span></p>
//                                         </>
//                                     )}
//                                 </div>
//                             </div>
//                         ))}
//                     </>
//                 )}
//             </div>
//         </div >
//     );
// };

// export default BookingPage;
// productsource.js

export const productColumns = [
  { field: "id", headerName: "ID", width: 70 },
  {
    field: "product",
    headerName: "Product",
    width: 230,
    renderCell: (params) => {
      return (
        <div className="cellWithImg">
          <img className="cellImg" src={params.row.img} alt="product" />
          {params.row.name}
        </div>
      );
    },
  },
  {
    field: "price",
    headerName: "Price",
    width: 100,
  },
  {
    field: "stock",
    headerName: "Stock",
    width: 100,
  },
  {
    field: "status",
    headerName: "Status",
    width: 160,
    renderCell: (params) => {
      return (
        <div className={`cellWithStatus ${params.row.status}`}>
          {params.row.status}
        </div>
      );
    },
  },
];

export const productRows = [
  {
    id: 1,
    name: "Tata Salt",
    img: "https://images.pexels.com/photos/6784149/pexels-photo-6784149.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    price: "₹25",
    stock: 120,
    status: "active",
  },
  {
    id: 2,
    name: "Parle-G Biscuits",
    img: "https://images.pexels.com/photos/6602820/pexels-photo-6602820.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    price: "₹10",
    stock: 300,
    status: "active",
  },
  {
    id: 3,
    name: "Amul Butter",
    img: "https://images.pexels.com/photos/4588430/pexels-photo-4588430.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    price: "₹52",
    stock: 80,
    status: "pending",
  },
  {
    id: 4,
    name: "Dabur Honey",
    img: "https://images.pexels.com/photos/5946554/pexels-photo-5946554.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    price: "₹199",
    stock: 60,
    status: "active",
  },
  {
    id: 5,
    name: "Fortune Rice Bran Oil",
    img: "https://images.pexels.com/photos/6784147/pexels-photo-6784147.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    price: "₹130",
    stock: 40,
    status: "passive",
  },
  {
    id: 6,
    name: "Maggi Noodles",
    img: "https://images.pexels.com/photos/6602818/pexels-photo-6602818.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    price: "₹14",
    stock: 250,
    status: "active",
  },
  {
    id: 7,
    name: "Surf Excel",
    img: "https://images.pexels.com/photos/6784151/pexels-photo-6784151.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    price: "₹210",
    stock: 35,
    status: "passive",
  },
  {
    id: 8,
    name: "Colgate Toothpaste",
    img: "https://images.pexels.com/photos/6621483/pexels-photo-6621483.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    price: "₹95",
    stock: 90,
    status: "active",
  },
  {
    id: 9,
    name: "Dettol Handwash",
    img: "https://images.pexels.com/photos/6814247/pexels-photo-6814247.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    price: "₹99",
    stock: 70,
    status: "pending",
  },
  {
    id: 10,
    name: "Britannia Bread",
    img: "https://images.pexels.com/photos/6784145/pexels-photo-6784145.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    price: "₹40",
    stock: 150,
    status: "active",
  },
];

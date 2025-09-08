export const userColumns = [
  { field: "id", headerName: "ID", width: 70 },
  {
    field: "user",
    headerName: "User",
    width: 230,
    renderCell: (params) => {
      return (
        <div className="cellWithImg">
          <img className="cellImg" src={params.row.img} alt="avatar" />
          {params.row.username}
        </div>
      );
    },
  },
  {
    field: "email",
    headerName: "Email",
    width: 230,
  },

  {
    field: "age",
    headerName: "Age",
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

//temporary data
// Updated temporary data with Indian usernames
export const userRows = [
  {
    id: 1,
    username: "Aarav Sharma",
    img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    status: "active",
    email: "aarav.sharma@gmail.com",
    age: 35,
  },
  {
    id: 2,
    username: "Priya Singh",
    img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    email: "priya.singh@gmail.com",
    status: "passive",
    age: 42,
  },
  {
    id: 3,
    username: "Rahul Verma",
    img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    email: "rahul.verma@gmail.com",
    status: "pending",
    age: 45,
  },
  {
    id: 4,
    username: "Ananya Iyer",
    img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    email: "ananya.iyer@gmail.com",
    status: "active",
    age: 16,
  },
  {
    id: 5,
    username: "Vikram Patel",
    img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    email: "vikram.patel@gmail.com",
    status: "passive",
    age: 22,
  },
  {
    id: 6,
    username: "Neha Mehta",
    img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    email: "neha.mehta@gmail.com",
    status: "active",
    age: 15,
  },
  {
    id: 7,
    username: "Rohan Desai",
    img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    email: "rohan.desai@gmail.com",
    status: "passive",
    age: 44,
  },
  {
    id: 8,
    username: "Sneha Reddy",
    img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    email: "sneha.reddy@gmail.com",
    status: "active",
    age: 36,
  },
  {
    id: 9,
    username: "Amitabh Joshi",
    img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    email: "amitabh.joshi@gmail.com",
    status: "pending",
    age: 65,
  },
  {
    id: 10,
    username: "Kavya Nair",
    img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    email: "kavya.nair@gmail.com",
    status: "active",
    age: 65,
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

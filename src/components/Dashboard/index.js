import "./index.css"


const Dashboard = () => {

    const products = [
        {
            "_id": "6996bd7dcb8313b3942bf953",
            "name": "Kid Tapered Slim Fit Trouser",
            "description": "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
            "price": 38,
            "image": [
                "https://res.cloudinary.com/dokbp23jt/image/upload/v1771486588/idlnawmvut6peohc1pm1.png"
            ],
            "category": "Women",
            "subCategory": "bottomwear",
            "sizes": [
                "S",
                "M",
                "XL",
                "L",
                "XXL"
            ],
            "bestSeller": true,
            "date": 1771486589273,
            "__v": 0
        },
        {
            "_id": "6996bdc3cb8313b3942bf956",
            "name": "Kid Tapered Slim Fit Trouser",
            "description": "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
            "price": 400,
            "image": [
                "https://res.cloudinary.com/dokbp23jt/image/upload/v1771486658/jejxh31mqt5anjgjsbg5.png"
            ],
            "category": "Women",
            "subCategory": "Winterwear",
            "sizes": [
                "S",
                "M",
                "L",
                "XL",
                "XXL"
            ],
            "bestSeller": true,
            "date": 1771486659874,
            "__v": 0
        },
        {
            "_id": "6996be14cb8313b3942bf95a",
            "name": "Men Round Neck Pure Cotton T-shirt",
            "description": "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.\r\n\r\n",
            "price": 700,
            "image": [
                "https://res.cloudinary.com/dokbp23jt/image/upload/v1771486739/s1asrzhuvot9jevrsjvd.png"
            ],
            "category": "Men",
            "subCategory": "Topwear",
            "sizes": [
                "S",
                "M",
                "L",
                "XL",
                "XXL"
            ],
            "bestSeller": true,
            "date": 1771486740290,
            "__v": 0
        },
        {
            "_id": "6996be3bcb8313b3942bf95c",
            "name": "Boy Round Neck Pure Cotton T-shirt",
            "description": "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
            "price": 455,
            "image": [
                "https://res.cloudinary.com/dokbp23jt/image/upload/v1771486778/boea8mhcgf0smmwzdhdr.png"
            ],
            "category": "Kids",
            "subCategory": "Topwear",
            "sizes": [
                "S",
                "M",
                "L",
                "XL",
                "XXL"
            ],
            "bestSeller": true,
            "date": 1771486779494,
            "__v": 0
        },
        {
            "_id": "6996c326cb8313b3942bf964",
            "name": "Women Zip-Front Relaxed Fit Jacket",
            "description": "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
            "price": 455,
            "image": [
                "https://res.cloudinary.com/dokbp23jt/image/upload/v1771488036/vltsno3kadipcw2ssm64.png"
            ],
            "category": "Women",
            "subCategory": "bottomwear",
            "sizes": [
                "S",
                "M",
                "L",
                "XL",
                "XXL"
            ],
            "bestSeller": true,
            "date": 1771488038139,
            "__v": 0
        },
        {
            "_id": "6996c326cb8313b3942bf966",
            "name": "Women Zip-Front Relaxed Fit Jacket",
            "description": "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
            "price": 455,
            "image": [
                "https://res.cloudinary.com/dokbp23jt/image/upload/v1771488037/k2kkoairn4lm47i6rdnd.png"
            ],
            "category": "Women",
            "subCategory": "bottomwear",
            "sizes": [
                "S",
                "M",
                "L",
                "XL",
                "XXL"
            ],
            "bestSeller": true,
            "date": 1771488038500,
            "__v": 0
        },
        {
            "_id": "6996c344cb8313b3942bf968",
            "name": "Men Tapered Fit Flat-Front Trousers",
            "description": "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.\r\n\r\n",
            "price": 548,
            "image": [
                "https://res.cloudinary.com/dokbp23jt/image/upload/v1771488066/qshglbzpnhidzfxeqpsf.png"
            ],
            "category": "Men",
            "subCategory": "bottomwear",
            "sizes": [
                "S",
                "M",
                "L",
                "XL",
                "XXL"
            ],
            "bestSeller": true,
            "date": 1771488068023,
            "__v": 0
        },
        {
            "_id": "6996c368cb8313b3942bf96a",
            "name": "Girls Round Neck Cotton Top",
            "description": "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
            "price": 455,
            "image": [
                "https://res.cloudinary.com/dokbp23jt/image/upload/v1771488103/qx4bhfdgkrx038hzpmmi.png"
            ],
            "category": "Kids",
            "subCategory": "Topwear",
            "sizes": [
                "S",
                "M",
                "L",
                "XL",
                "XXL"
            ],
            "bestSeller": true,
            "date": 1771488104280,
            "__v": 0
        },
        {
            "_id": "6996c388cb8313b3942bf96c",
            "name": "Women Zip-Front Relaxed Fit Jacket",
            "description": "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
            "price": 68,
            "image": [
                "https://res.cloudinary.com/dokbp23jt/image/upload/v1771488135/qocno4xucftalvyg1k1n.png"
            ],
            "category": "Women",
            "subCategory": "Topwear",
            "sizes": [
                "S",
                "M",
                "L",
                "XL",
                "XXL"
            ],
            "bestSeller": true,
            "date": 1771488136742,
            "__v": 0
        },
        {
            "_id": "6996c3a2cb8313b3942bf96e",
            "name": "Men Printed Plain Cotton Shirt",
            "description": "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.\r\n\r\n",
            "price": 444,
            "image": [
                "https://res.cloudinary.com/dokbp23jt/image/upload/v1771488161/bxgdisr7ya21s7g8sopl.png"
            ],
            "category": "Men",
            "subCategory": "Topwear",
            "sizes": [
                "S",
                "M",
                "L",
                "XL",
                "XXL"
            ],
            "bestSeller": true,
            "date": 1771488162602,
            "__v": 0
        },
        {
            "_id": "6996c3becb8313b3942bf970",
            "name": "Women Zip-Front Relaxed Fit Jacket",
            "description": "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
            "price": 444,
            "image": [
                "https://res.cloudinary.com/dokbp23jt/image/upload/v1771488189/cphdlkpeszqaywpoyzi1.png"
            ],
            "category": "Women",
            "subCategory": "Winterwear",
            "sizes": [
                "S",
                "M",
                "L",
                "XL",
                "XXL"
            ],
            "bestSeller": true,
            "date": 1771488190959,
            "__v": 0
        },
        {
            "_id": "6996c3e2cb8313b3942bf972",
            "name": "Men Slim Fit Relaxed Denim Jacket",
            "description": "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.\r\n",
            "price": 555,
            "image": [
                "https://res.cloudinary.com/dokbp23jt/image/upload/v1771488225/son2xc9amjiizjxs5oia.png"
            ],
            "category": "Men",
            "subCategory": "Winterwear",
            "sizes": [
                "S",
                "M",
                "L",
                "XL",
                "XXL"
            ],
            "bestSeller": true,
            "date": 1771488226384,
            "__v": 0
        },
        {
            "_id": "6996c4e5cb8313b3942bf978",
            "name": "Men Slim Fit Relaxed Denim Jacket",
            "description": "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.\r\n\r\n",
            "price": 455,
            "image": [
                "https://res.cloudinary.com/dokbp23jt/image/upload/v1771488483/cqgyboytnv62k8n8pozh.png"
            ],
            "category": "Men",
            "subCategory": "Topwear",
            "sizes": [
                "S",
                "M",
                "L",
                "XL",
                "XXL"
            ],
            "bestSeller": true,
            "date": 1771488485150,
            "__v": 0
        },
        {
            "_id": "6996c508cb8313b3942bf97a",
            "name": "Women Zip-Front Relaxed Fit Jacket",
            "description": "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.\r\n\r\n",
            "price": 444,
            "image": [
                "https://res.cloudinary.com/dokbp23jt/image/upload/v1771488519/msx5w5dcdjryctgu9kxf.png"
            ],
            "category": "Women",
            "subCategory": "Topwear",
            "sizes": [
                "S",
                "M",
                "L",
                "XL",
                "XXL"
            ],
            "bestSeller": true,
            "date": 1771488520845,
            "__v": 0
        },
        {
            "_id": "6996c532cb8313b3942bf97c",
            "name": "Men Slim Fit Relaxed Denim Jacket",
            "description": "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.\r\n\r\n",
            "price": 444,
            "image": [
                "https://res.cloudinary.com/dokbp23jt/image/upload/v1771488560/mzkkcyo37t96d4m5lgvs.png"
            ],
            "category": "Men",
            "subCategory": "Topwear",
            "sizes": [
                "S",
                "M",
                "L",
                "XL",
                "XXL"
            ],
            "bestSeller": true,
            "date": 1771488562400,
            "__v": 0
        },
        {
            "_id": "6996c56ccb8313b3942bf97e",
            "name": "Men Round Neck Pure Cotton T-shirt",
            "description": "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.\r\n\r\n",
            "price": 422,
            "image": [
                "https://res.cloudinary.com/dokbp23jt/image/upload/v1771488618/u0zk8rqpdf353ywffjbj.png"
            ],
            "category": "Men",
            "subCategory": "Topwear",
            "sizes": [
                "S",
                "M",
                "L",
                "XL",
                "XXL"
            ],
            "bestSeller": true,
            "date": 1771488620135,
            "__v": 0
        },
        {
            "_id": "6996c585cb8313b3942bf980",
            "name": "Men Tapered Fit Flat-Front Trousers",
            "description": "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.\r\n\r\n",
            "price": 433,
            "image": [
                "https://res.cloudinary.com/dokbp23jt/image/upload/v1771488643/k7nhf6wt01fotvfmzgrt.png"
            ],
            "category": "Men",
            "subCategory": "bottomwear",
            "sizes": [
                "S",
                "M",
                "L",
                "XL",
                "XXL"
            ],
            "bestSeller": true,
            "date": 1771488645296,
            "__v": 0
        },
        {
            "_id": "6996c5b3cb8313b3942bf982",
            "name": "Women Round Neck Cotton Top",
            "description": "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.\r\n\r\n",
            "price": 433,
            "image": [
                "https://res.cloudinary.com/dokbp23jt/image/upload/v1771488690/zgz1nx5v9ay9h9dkaqc6.png"
            ],
            "category": "Women",
            "subCategory": "Topwear",
            "sizes": [
                "S",
                "M",
                "L",
                "XL",
                "XXL"
            ],
            "bestSeller": true,
            "date": 1771488691865,
            "__v": 0
        },
        {
            "_id": "6996c5cecb8313b3942bf984",
            "name": "Men Tapered Fit Flat-Front Trousers",
            "description": "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.\r\n\r\n",
            "price": 333,
            "image": [
                "https://res.cloudinary.com/dokbp23jt/image/upload/v1771488716/jknrrsosliyrfm2ky7oh.png"
            ],
            "category": "Men",
            "subCategory": "bottomwear",
            "sizes": [
                "S",
                "M",
                "L",
                "XL",
                "XXL"
            ],
            "bestSeller": true,
            "date": 1771488718036,
            "__v": 0
        }
    ]

    const onRenderProduct = (item) => {
        console.log(item)
        const { image, name, description, price } = item
        //                <p className="product-des">{description}</p>

        return (
            <div className="product">
                <img src={image[0]} alt={name} className="product-image" />
                <p className="product-name">{name}</p>
                <p className="product-price">₹{price}</p>

            </div>
        )
    }


    return (
        <div className="dashboard-container">

            <h1>Latest Collections</h1>
            <ul className="products">
                {
                    products.map((item) => (
                        <li key={item._id} className="product-item " >

                            {onRenderProduct(item)}
                        </li>
                    ))
                }

            </ul>

        </div>
    )
}



export default Dashboard
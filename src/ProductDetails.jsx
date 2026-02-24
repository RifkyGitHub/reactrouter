import { useParams } from "react-router"

export default function ProductDetails() {
    const params= useParams();
    return (
        <>
        <h1>Product Details {params.id}</h1>
        <p>product details page</p>
        </>
    )
}

import { useState } from "react";
import Button from "../components/Button/Button"
export default function Home() {
    const [loading, setLoading] = useState(false);

    const handleClick = () => {
        console.log("clicked");
        setLoading(true);

        // simulate API call
        setTimeout(() => {
            setLoading(false);
        }, 2000);
    };
    return (
        <>
            <h1>Home</h1>
            <Button variant="primary" size="lg" loading={loading} onClick={handleClick}>Hello</Button>
            <Button variant="secondary" size="md">Hello</Button>
            <Button variant="primary" size="lg">Hello</Button>
        </>
    )
}
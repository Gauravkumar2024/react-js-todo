import { useState } from "react";


export const Weather_input = ({ onSearch }) => {
    const [city, setCity] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault()
        onSearch(city)
        setCity('')
    }
    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Enter Your City" required name="city"
                value={city}
                onChange={(e) => setCity(e.target.value)} autoComplete="off" />
            <button>
                search
            </button>
        </form>
    )
}
"use client";
import { useState } from "react"; 
export default function MyChalkboard() {
const [text, setText] = useState('');   
const handleText = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
}
return (
        <>
        <input type="text" value={text} onChange={handleText}/>
        <h1>{text}</h1>
        </>
    );
}
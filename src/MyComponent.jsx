import { use, useEffect, useState } from "react";

export default function MyComponent() {
    const [value, setValue] = useState(45); //das ist das was der usa ein giebt 
    const [result, setResuit] = useState(90); // was der computer ausrechnet

    useEffect(() => {
        const n = Number(value);
        setResuit(Number.isFinite(n) ? n * 2 : 0); // was der computer ausrechnet
    }, [value]);
}

    return (
        <div style={}>
        
)

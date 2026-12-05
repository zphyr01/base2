"use client";

import React from 'react'
import { API_URL } from '@/lib/config'

export default function BackendStatus() {
    const [message, setMessage] = React.useState("Checking backend...");

    React.useEffect(() => {
        fetch(`${API_URL}/api/health`)
            .then((res) => res.json())
            .then((data) => setMessage(`Backend says: ${data.status}`))
            .catch(() => setMessage("Could not reach the backend"));
    }, []);
    
    return <p>{message}</p>
}

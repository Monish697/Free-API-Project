import { useEffect, useState } from "react";
import axios from "axios";
import Card from "./components/Card";

export default function App() {
    const [cat, setCat] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        axios
            .get("https://api.freeapi.app/api/v1/public/cats/cat/random")
            .then((res) => {
                const payload = res.data.data ?? res.data;
                setCat(payload);
            })
            .catch(() => setCat(null))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="min-h-screen bg-gray-900 text-white flex items-start justify-center py-12 px-4">
            <div className="max-w-4xl w-full">
                <h1 className="text-2xl font-semibold mb-6">Random Cat</h1>

                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="flex items-center gap-3 text-gray-300">
                            <div className="w-6 h-6 border-2 border-t-transparent border-gray-300 rounded-full animate-spin" />
                            <span>Loading...</span>
                        </div>
                    </div>
                ) : (
                    cat && (
                        <div className="mt-6 flex items-center justify-center">
                            <Card cat={cat} />
                        </div>
                    )
                )}
            </div>
        </div>
    );
}

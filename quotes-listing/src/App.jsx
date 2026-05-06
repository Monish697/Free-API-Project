import { useEffect, useState } from "react";
import axios from "axios";
import Card from "./components/Card";

export default function App() {
    const [quotes, setQuotes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        axios
            .get("https://api.freeapi.app/api/v1/public/quotes")
            .then((res) => {
                setQuotes(res.data.data.data);
            })
            .catch(() => setQuotes([]))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="min-h-screen bg-gray-900 text-white flex items-start justify-center py-12 px-4">
            <div className="max-w-4xl w-full">
                <h1 className="text-2xl font-semibold mb-6">Quotes</h1>

                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="flex items-center gap-3 text-gray-300">
                            <div className="w-6 h-6 border-2 border-t-transparent border-gray-300 rounded-full animate-spin" />
                            <span>Loading...</span>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                        {quotes.map((quote) => (
                            <Card key={quote.id} quote={quote} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

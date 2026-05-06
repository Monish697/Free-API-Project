export default function LoadingState({ label }) {
    return (
        <div className="flex items-center justify-center py-12">
            <div className="flex items-center gap-3 text-gray-300">
                <div className="w-6 h-6 rounded-full border-2 border-t-transparent border-gray-300 animate-spin" />
                <span>{label}</span>
            </div>
        </div>
    );
}

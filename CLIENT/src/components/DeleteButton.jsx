import { useState } from 'react'
export default function DeleteButton({ onConfirm ,message}) {
    const [cancelDelete, setCancelDelete] = useState(false);
    return (
        <div>
            <button className="text-xs text-rose-600 hover:text-rose-800 hover:bg-rose-50 px-2 py-1 rounded border border-rose-200 transition ml-2" onClick={() => { setCancelDelete(true) }}>
                🗑️
            </button>
            {cancelDelete && (
                <div className="fixed inset-0 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs z-50">
                    <div className="bg-white p-6 rounded shadow-lg w-96">
                        <p className="mb-4" >{message}</p>
                        <div className="flex justify-end gap-2">
                            <button className="bg-gray-300 hover:bg-gray-500 text-gray-800 font-bold py-2 px-4 rounded" onClick={() => setCancelDelete(false)}>
                                ביטול
                            </button>
                            <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded" onClick={() => {
                                onConfirm();
                                setCancelDelete(false);
                            }}>
                                מחיקה
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

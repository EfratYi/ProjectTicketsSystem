import { searchOption } from '../constants/ticketOptions.jsx'
import React, { useState, useRef } from 'react'
export default React.memo(function SearchOptions({
    searchFields,
    setSearchFields,
    searchText,
    setSearchText
}) {
    const [isOpenSearch, setIsOpenSearch] = useState(false);
    const placeholderSearch = searchOption.filter(option => searchFields.includes(option.name)).map(option => option.label).join(', ');
    const ref = useRef("");
    const closeOpenMenus = (e) => {
        if (isOpenSearch && !ref.current?.contains(e.target)) {
            setIsOpenSearch(false)
        }
    }
    document.addEventListener('mousedown', closeOpenMenus)
    const handleSearchChange = (name, checked) => {
        const fields = checked ? [...searchFields, name] : searchFields.filter(field => field !== name);
        setSearchFields(fields);
        if (fields.length === 0) {
            setSearchText("");
        }
    };
    return (
        <div className="relative flex items-center mr-2 w-64 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/30 focus-within:border-blue-500 transition" ref={ref}>
            <span className="text-gray-400 text-sm ml-2 select-none">
                🔍
            </span>
            <input
                key={searchFields}
                type="text"
                autoFocus
                placeholder={`חפש לפי ${placeholderSearch || '...'}`}
                value={searchText}
                onChange={e => setSearchText(e.target.value)}
                disabled={searchFields.length === 0}
                className="w-full bg-transparent text-sm text-gray-700 caret-black focus:outline-none"
            />
            <button
                onClick={() => setIsOpenSearch(prev => !prev)}
                onMouseDown={e => e.preventDefault()}
                className="text-gray-500 cursor-pointer px-1" >
                ▾
            </button>

            {isOpenSearch && (
                <div className="absolute top-full right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-4 w-48 z-20">
                    <h3 className="text-sm font-semibold mb-3">
                        חיפוש לפי
                    </h3>
                    {searchOption.map(option => (
                        <label
                            key={option.name}
                            className="flex items-center gap-2 mb-2 cursor-pointer text-sm" >
                            <input
                                type="checkbox"
                                className="w-4 h-4 shrink-0 accent-blue-500"
                                checked={searchFields.includes(option.name)}
                                onChange={e => handleSearchChange(option.name, e.target.checked)}
                            />
                            <span>{option.label}</span>
                        </label>
                    ))}
                </div>
            )}
        </div>
    );
})
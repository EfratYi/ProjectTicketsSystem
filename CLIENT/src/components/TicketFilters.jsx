import React, { useState, useRef } from 'react'
import { filterOption } from '../constants/ticketOptions.jsx'
export default React.memo(
    function TicketFilters({ filters, onSetFilters }) {
        const [isOpenFilter, seIsOpenFilter] = useState(false)
        const ref = useRef("");
        const closeOpenMenus = (e) => {
            if (isOpenFilter && !ref.current?.contains(e.target)) {
                seIsOpenFilter(false)
            }
        }
        document.addEventListener('mousedown', closeOpenMenus)
        const handleFilterChange = (name, value, checked) => {
            onSetFilters(prev => {
                const currentValues = prev[name] || [];
                return {
                    ...prev,
                    [name]: checked ? [...currentValues, value] : currentValues.filter(v => v !== value)
                };
            });
        };
        return (
            <div className="relative" ref={ref}>
                <button
                    onClick={() => seIsOpenFilter(!isOpenFilter)}
                    className="flex items-center justify-center gap-2h-10 px-4 bg-gray-50 border border-gray-200 rounded-lg shadow-sm text-sm text-gray-700 hover:bg-gray-100 transition cursor-pointer">
                    <span>☰</span>
                    סינון
                </button>
                {isOpenFilter && (
                    <div className="absolute top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-4 w-64 z-20">
                        <button
                            onClick={() => onSetFilters("")}
                            className="flex items-center justify-center gap-2h-10 px-4 bg-gray-50 border border-gray-200 rounded-lg shadow-sm text-sm text-gray-700 hover:bg-gray-100 transition cursor-pointer">
                            נקה סינון
                        </button>
                        {filterOption.map((filter) =>
                            <div key={filter.name} className="mb-4 text-right">
                                <h3 className="text-base font-semibold text-gray-800 mb-2">
                                    {filter.label}
                                </h3>
                                {filter.options.map((option) =>
                                    <label
                                        key={option.value}
                                        className="flex flex-row items-center justify-start gap-2 mb-2 cursor-pointer text-sm">
                                        <input
                                            type="checkbox"
                                            className="w-4 h-4 shrink-0 accent-blue-500"
                                            checked={filters[filter.name]?.includes(option.value) || false}
                                            onChange={(e) => handleFilterChange(filter.name, option.value, e.target.checked)}
                                        />
                                        <span>{option.label}</span>
                                    </label>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>
        )
    }
)

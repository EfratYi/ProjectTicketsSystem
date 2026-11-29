import { memo } from 'react'
import { statuses, priorities } from '../constants/ticketOptions.jsx'
import DeleteButton from '../components/DeleteButton.jsx'
export default memo(function TicketRow({ ticket, onStatusChange, onDelete }) {
    const formattedDate = new Date(ticket.createdAt)
    return (
        <>
            <tr className="hover:bg-gray-100">
                <td className="px-6 py-3">{ticket.title}</td>
                <td className="px-6 py-3 align-top">
                    <div dir="ltr" className="max-h-[12vh] overflow-y-auto pr-2">
                        <div dir="rtl" className="whitespace-pre-wrap text-sm leading-relaxed text-right">
                            {ticket.problemDescription}
                        </div>
                    </div>
                </td>
                <td className="px-6 py-3">
                    <select value={ticket.status} onChange={(e) => onStatusChange(ticket.id, e.target.value)} className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                        {statuses.map((status) => (
                            <option key={status.value} value={status.value}>
                                {status.label}
                            </option>
                        ))}
                    </select>
                </td>
                <td className="px-6 py-3">{priorities.find((p) => p.value === ticket.priority)?.label || ticket.priority}</td>
                <td className="px-6 py-3">{formattedDate.toLocaleString()}</td>
                <td>
                    <DeleteButton onConfirm={() => onDelete(ticket.id)} message={"האם אתה בטוח שברצונך למחוק את קריאת השירות הזו?"}/>
                </td>
            </tr>
        </>
    )
})
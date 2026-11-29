import { useEffect, useState, useCallback } from 'react'
import { useDebounce } from '../hook/useDebounce.jsx'
import { getTickets, updateTicketStatus, deleteTicket, createTicket } from '../services/api.js'
import TicketRow from './TicketRow.jsx'
import CreateTicket from '../components/CreateTicket.jsx'
import TicketFilters from '../components/TicketFilters.jsx'
import TicketTable from '../components/TicketTable.jsx'
import SearchOptions from '../components/SearchOptions.jsx'
export default function TicketsPage() {
    const [tickets, setTickets] = useState([])
    const [loading, setLoading] = useState(true)
    const [isCreateOpen, setIsCreateOpen] = useState(false)
    const [error, setError] = useState("");
    const [pageErrors, setPageErrors] = useState("")
    const [searchFields, setSearchFields] = useState([]);
    const [searchText, setSearchText] = useState("");
    const debouncedText = useDebounce(searchText, 1000);

    const [filters, setFilters] = useState({});

    useEffect(() => {
        const fetchTickets = async () => {
            setPageErrors("")
            try {
                const response = await getTickets(filters, searchFields, debouncedText)
                setTickets(response.data);
            } catch (error) {
                console.error('Error fetching tickets:', error);
                const pageError = Object.values(error.response?.data?.errors || {}).flat()[0] || 'בעיה בטעינת הנתונים  ';
                setPageErrors(pageError)
            } finally {
                setLoading(false);
            }
        };

        fetchTickets();
    }, [filters, searchFields, debouncedText]);

    const handleStatusChange = useCallback(async (ticketId, newStatus) => {
        try {
            await updateTicketStatus(ticketId, newStatus);
            const statusFilters = filters.status || [];
            const isMismatch = (!statusFilters.some((value) => value == newStatus));
            if (isMismatch) {
                setTickets((prevTickets) =>
                    prevTickets.filter((ticket) =>
                        ticket.id === ticketId
                    )
                );
            }
            else {
                setTickets((prevTickets) =>
                    prevTickets.map((ticket) =>
                        ticket.id === ticketId ? { ...ticket, status: newStatus } : ticket
                    )
                );
            }

        } catch (error) {
            console.error('Error updating ticket status:', error);
            alert('לא ניתן היה לעדכן את הסטטוס בשרת');
        }
    }, []);
    const handleDeleteTicket = useCallback(async (ticketId) => {
        try {
            await deleteTicket(ticketId);
            setTickets((prevTickets) => prevTickets.filter((ticket) => ticket.id !== ticketId));
        } catch (error) {
            console.error('Error deleting ticket:', error);
            alert('לא ניתן למחוק את הקריאת שירות ');
        }
    }, []);
    const handleCreateTicket = useCallback(async (newTicket) => {
        setError("");
        try {
            const response = await createTicket(newTicket);
            const isMismatch = Object.entries(filters).some(([key, values]) => {
                if (!values || values.length === 0) return false;
                return !values.some((value) => value == response.data[key])
            });
            const isSearchMismatch = debouncedText && !Object.entries(searchFields).some((key) => {
                if (!searchFields || searchFields.length === 0) return false;
                return !String(response.data[key]).toLowerCase().includes(debouncedText.toLowerCase());
            });
            if (!isMismatch && !isSearchMismatch) {
                setTickets((prevTickets) => [...prevTickets, response.data])
            }
            setIsCreateOpen(false);
        }

        catch (error) {
            console.error('Error deleting ticket:', error);
            const serverError = Object.values(error.response?.data?.errors || {}).flat()[0] || 'לא ניתן ליצור קריאת תמיכה ';
            setError(serverError);
        }

    }, [filters, debouncedText]);
    if (loading) return <p className="text-blue-600 font-medium">טוען נתונים...</p>;
    return (
        <div>
            <div className="mt-8 overflow-x-auto">
                <button className="border rounded-md py-1 px-2 focus:outline-none bg-blue-300 hover:bg-blue-500 " onClick={() => setIsCreateOpen(true)}>
                    צור קריאה חדשה
                </button>
                {isCreateOpen && (
                    <div className="fixed inset-0 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs z-50">
                        <CreateTicket onCreateTicket={handleCreateTicket} onClose={() => { setError(""); setIsCreateOpen(false); }} errorMessage={error} />
                    </div>
                )}
            </div>
            <div className="flex items-center justify-start gap-3 mt-6 pt-3">
                <TicketFilters filters={filters} onSetFilters={setFilters} />
                <SearchOptions
                    searchFields={searchFields}
                    setSearchFields={setSearchFields}
                    searchText={searchText}
                    setSearchText={setSearchText}
                />
            </div>
            {pageErrors ? (
                <div className="bg-red-50 text-red-700 px-4 py-3 rounded mt-4 relative">
                    <span className="block sm:inline">{pageErrors}</span>
                </div>
            ) : <div>
                {tickets.length === 0 ? (
                    <p className="text-gray-600 mt-4">אין קריאות תמיכה להצגה.</p>
                ) : (
                    <div className="mt-4 h-[65vh] overflow-auto border border-gray-300 rounded-lg shadow-md bg-white">
                        <TicketTable>
                            {tickets.map((ticket) => (
                                <TicketRow key={ticket.id} ticket={ticket} onStatusChange={handleStatusChange} onDelete={handleDeleteTicket} />
                            ))}
                        </TicketTable>
                    </div>
                )}
            </div>
            }
        </div>
    );
}

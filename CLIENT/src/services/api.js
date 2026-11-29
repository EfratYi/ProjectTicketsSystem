import axios from 'axios'

const api = axios.create({
    baseURL: 'https://localhost:7142/api',
})

export const getTickets = (filters, searchFields, debouncedText) => {
    const hasSearch = searchFields.length > 0 && debouncedText.trim() !== "";
    return api.get('/tickets', {
        params: {
            ...filters,
            searchFields: hasSearch ? searchFields : undefined,
            search: hasSearch ? debouncedText : undefined
        },
        paramsSerializer: {
            indexes: null
        }
    });
};
export const updateTicketStatus = (ticketId, newStatus) => api.patch(`/tickets/${ticketId}`, null, { params: { status: newStatus } })
export const deleteTicket = (ticketId) => api.delete(`/tickets/${ticketId}`)
export const createTicket = (ticketData) => api.post('/tickets', ticketData)

export default api
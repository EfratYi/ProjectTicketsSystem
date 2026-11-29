using Microsoft.EntityFrameworkCore;
using TicketsServer.Data;
using TicketsServer.Entities;
using TicketsServer.Enums;

namespace TicketsServer.Repository
{
    public class TicketRepository : ITicketRepository
    {
        private readonly AppDbContext _context;
        public TicketRepository(AppDbContext context)
        {
            _context = context;
        }
        public async Task<Ticket> CreateAsync(Ticket ticket)
        {
            _context.Tickets.Add(ticket);
             await _context.SaveChangesAsync();
            return ticket;
        }
        public async Task<bool> UpdateStatusAsync(int id, TicketStatus ticketStatus)
        {
            var ticket = await _context.Tickets.FindAsync(id);
            if (ticket == null) { 
                return false;
            }
            ticket.Status = ticketStatus;
            await _context.SaveChangesAsync();
            return true;
        }
        public async Task<bool> DeleteAsync(int id) {
            var ticket = await _context.Tickets.FindAsync(id);
            if (ticket == null)
            {
                return false;
            }
            _context.Tickets.Remove(ticket);
            await _context.SaveChangesAsync();
            return true;
        }
        public async Task<List<Ticket>> GetAllAsync(TicketFilter? ticketFilter, string? search, string[]? searchFields)
        {
            var query = _context.Tickets.AsQueryable();
            if (ticketFilter?.Status is not null)
            {
                if (ticketFilter?.Status.Length>0)
                {
                    query = query.Where(t => ticketFilter.Status.Contains(t.Status));
                }             
            }
            if (ticketFilter?.Priority is not null)
            {
                if (ticketFilter?.Priority.Length > 0)
                {
                    query = query.Where(t => ticketFilter.Priority.Contains(t.Priority));
                }
            }
            if (!string.IsNullOrWhiteSpace(search)&& searchFields?.Length > 0)
            {
                var term = search.Trim().ToLower();
                query = query.Where(t => (searchFields.Contains("Title") && t.Title.ToLower().Contains(term)));
            }
            return await query.OrderByDescending(t=>t.CreatedAt).ToListAsync();
        }

    }
}

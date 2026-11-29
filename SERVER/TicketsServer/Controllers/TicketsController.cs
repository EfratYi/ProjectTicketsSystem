using System.Threading.Tasks;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ModelBinding;
using TicketsServer.DTOs;
using TicketsServer.Enums;
using TicketsServer.Services;

namespace TicketsServer.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TicketsController : ControllerBase
    {
        private readonly ITicketService _ticketService;
        public TicketsController(ITicketService ticketService)
        {
            _ticketService = ticketService;
        }
        [HttpGet]
        public async Task<IActionResult> GetAllTickets([FromQuery] TicketFilter? ticketFilter, [FromQuery] string? search, [FromQuery] string[]? searchFields)
        {
            var tickets = await _ticketService.GetAllTickets(ticketFilter, search, searchFields);
            return Ok(tickets);
        }
        [HttpPost]
        public async Task<IActionResult> CreateTicket(CreateTicketDto createTicketDto)
        {
            var created = await _ticketService.CreateTicket(createTicketDto);
            return StatusCode(201, created);
        }
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTicket(int id)
        {
            var success = await _ticketService.DeleteTicket(id);
            if (!success)
            {
                return NotFound();
            }
            return NoContent();
        }
        [HttpPatch("{id}")]
        public async Task<IActionResult> UpdateTicketStatus(int id, [BindRequired] TicketStatus status)
        {
            var success=await _ticketService.UpdateTicketStatus(id, status);
            if (!success)
            {
                return NotFound();
            }
            return NoContent();
        }
     

    }
}

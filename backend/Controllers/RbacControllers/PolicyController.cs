using CasbinAccessDemo.Services;
using Microsoft.AspNetCore.Mvc;

namespace CasbinAccessDemo.Controllers.RbacControllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PolicyController : ControllerBase
    {
        private readonly IAuthorizationService _authService;

        public PolicyController(IAuthorizationService authService)
        {
            _authService = authService;
        }

        [HttpPost]
        [Route("/assign-role")]
        public async Task<IActionResult> AssignRole([FromQuery] string username, [FromQuery] string role)
        {
            await _authService.AssignRoleAsync(username, role);
            return StatusCode(200, $"Assigned role->{role} to user {username}");
        }

        [HttpPost]
        [Route("/add-permission")]
        public async Task<IActionResult> AddPermission(string role, string obj, string act)
        {
            await _authService.AddPermissionAsync(role, obj, act);
            return StatusCode(200, $"Granted {role}->{obj} [{act}]");
        }

        [HttpDelete]
        [Route("/empty-policy")]
        public async Task<IActionResult> ClearAllPolicies()
        {
            await _authService.ClearAllPoliciesAsync();
            return StatusCode(200, $"Policies deleted.");
        }
    }
}

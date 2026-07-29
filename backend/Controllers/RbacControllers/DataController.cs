using System.Configuration;
using CasbinAccessDemo.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CasbinAccessDemo.Controllers.RbacControllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DataController : ControllerBase
    {
        private readonly IAuthorizationService _authService;
        private readonly IConfiguration _config;

        public DataController(IAuthorizationService authService,IConfiguration config)
        {
            _authService = authService;
            _config = config;
        }

        [HttpGet]
        [Route("/getUserRole")]
        public async Task<IActionResult> GetUserRole(string username)
        {
            var role = await _authService.GetUserRoleAsync(username);
            if (role == null)
            {
                return StatusCode(404, null);
            }
            return StatusCode(200,role);
        }
    }
}

using CasbinAccessDemo.Data.AbacUserData;
using CasbinAccessDemo.Services;
using Microsoft.AspNetCore.Mvc;

namespace CasbinAccessDemo.Controllers.AbacControllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AbacController : ControllerBase
    {
        private readonly IAuthorizationService _authService;

        public AbacController(IAuthorizationService authService)
        {
            _authService = authService;
        }

        [HttpGet]
        [Route("/abac")]
        public async Task<IActionResult> AbacAccessTest([FromQuery] string username)
        {
            var obj = "/abac";
            var act = "GET";
            var user = FakeUserStore.GetUser(username);
            
            if (user == null)
            {
                return StatusCode(404, "That user doesn't exist.");
            }

            var result = await _authService.EnforceAsyncAbac(user, obj, act);

            if(!result)
            {
                return StatusCode(403, "You can't access this part.");
            }
            return StatusCode(200, $"Access granted. Welcome!\nUsername: {user.Username}, Role: {user.Role}.\nYou have successfully entered the ABAC-secured section.");
        }
    }
}

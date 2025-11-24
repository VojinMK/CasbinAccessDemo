using CasbinAccessDemo.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CasbinAccessDemo.Controllers.RbacControllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AboutController : ControllerBase
    {
        private readonly IAuthorizationService _authService;

        public AboutController(IAuthorizationService authService)
        {
            _authService = authService;
        }

        [HttpGet]
        [Route("/about")]
        public async Task<IActionResult> GetAbout([FromQuery] string username)
        {
            var obj = "/about";
            var act = "GET";
            if (!await _authService.EnforceAsync(username, obj, act))
            {
                return StatusCode(403, "You dont have access. Only registred users.");
            }
            var message = $"Hello, {username}! 👋\n\n" +
              "**Casbin** is a powerful and efficient authorization library that supports access control models like ACL, RBAC, and ABAC.\n\n" +
              "- 🔒 **RBAC** (Role-Based Access Control) is used here to manage user permissions through roles.\n" +
              "- 📄 Policies define which roles can access which endpoints (like `/about` with GET).\n" +
              "- 🧑‍💻 Your current role grants you permission to view this page.\n\n" +
              "🚫 **Note:** To access more advanced or restricted pages (such as admin panels or data modification endpoints), you will need to have a higher-level role (e.g., `user`, `admin`).\n\n" +
              $"🕒 Access time: {DateTime.UtcNow:yyyy-MM-dd HH:mm:ss} UTC";
            return StatusCode(200, message);
        }
    }
}

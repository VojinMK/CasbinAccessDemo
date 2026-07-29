using CasbinAccessDemo.Data;
using CasbinAccessDemo.Services;
using Microsoft.AspNetCore.Mvc;

namespace CasbinAccessDemo.Controllers.RbacControllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProfileController : ControllerBase
    {
        private readonly IAuthorizationService _authService;

        public ProfileController(IAuthorizationService authService)
        {
            _authService = authService;
        }

        [HttpGet]
        [Route("/profile")]
        public async Task<IActionResult> GetProfile([FromQuery]string username)
        {
            var obj = "/profile";
            var act = "GET";
            
            if(!await _authService.EnforceAsync(username,obj, act))
            {
                return StatusCode(403, "You don't have a profile.");
            }
            
            var message = $"Welcome back, {username}! 🎉\n\n" +
                         "Your access has been successfully authorized.\n\n" +
                         $"- **Last login**: {DateTime.UtcNow.ToString("yyyy-MM-dd HH:mm:ss")}\n\n";
            
            return StatusCode(200, message);
        }

        [HttpPut]
        [Route("/edit-profile")]
        public async Task<IActionResult> UpdateProfile([FromQuery] UpdateProfilRequest request)
        {
            var username = request.Name;
            var obj = "/profile";
            var act = "PUT";

            if(!await _authService.EnforceAsync(username, obj, act))
            {
                return StatusCode(403,"Acces denied, you dont have a profile");
            }
            
            var updateProfile = new
            {
                Username = username,
                Updated = true,
                Data = request
            };
            
            return StatusCode(200, updateProfile);
        }
    }
}

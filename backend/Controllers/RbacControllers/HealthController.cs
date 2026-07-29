using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CasbinAccessDemo.Controllers.RbacControllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class HealthController : ControllerBase
    {
        [HttpGet]
        [Route("/health")]
        public IActionResult GetHealth()
        {
            return Ok("Application is healthy");
        }
    }
}

using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CasbinAccessDemo.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AccessController : ControllerBase
    {
        private readonly IConfiguration _configuration;

        public AccessController(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        [HttpGet]
        [Route("/access-model")]
        public IActionResult GetAccessModel()
        {
            var model = _configuration["Casbin:UsedAccessModel"] ?? "rbac";
            return Ok(new {accessModel=model});
        }
    }
}

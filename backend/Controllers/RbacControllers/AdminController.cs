using CasbinAccessDemo.Services;
using CasbinAccessDemo.Services.DataAccess;
using CasbinAccessDemo.Services.DataAccess.Strategies;
using Microsoft.AspNetCore.Mvc;
using System.Linq;

namespace CasbinAccessDemo.Controllers.RbacControllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AdminController : ControllerBase
    {
        private readonly IAuthorizationService _authService;

        private readonly CasbinStrategyFactory _strategyFactory;

        private readonly IResultProvider _dataProvider;

        public AdminController(IAuthorizationService authService, CasbinStrategyFactory strategyFactory)
        {
            _authService = authService;
            _strategyFactory = strategyFactory;

            _dataProvider = _strategyFactory.Create();
        }

        [HttpGet]
        [Route("/admin")]
        public async Task<IActionResult> GetAdminData([FromQuery] string username)
        {
            var obj = "/admin";
            var act = "GET";

            if (!await _authService.EnforceAsync(username, obj, act))
            {
                return StatusCode(403, "Access denied, only admins can use this.");
            }
            var result = await _authService.GetCasbinRuleAsync();
            if(result == null)
            {
                return StatusCode(404, "Data is empty.");
            }
            return StatusCode(200,result );
        }

        [HttpGet]
        [Route("/admin/users")]
        public async Task<IActionResult> GetCasbinUsers([FromQuery] string username)
        {
            var obj = "/users";
            var act = "GET";

            if (!await _authService.EnforceAsync(username, obj, act))
            {
                return StatusCode(403, "Access denied, only admins can use this.");
            }

            var result = await _dataProvider.GetUsersAsync();
            return Ok(result);
        }

        [HttpGet]
        [Route("/admin/policies")]
        public async Task<IActionResult> GetAllPolicies([FromQuery]string username)
        {
            var obj = "/policy";
            var act = "GET";

            if(!await _authService.EnforceAsync(username, obj, act))
            {
                return StatusCode(403, "Access denied, only admins can see all policies");
            }
         
            var result = await _dataProvider.GetPoliciesAsync();

            //var resultToString = result.Select(g => $"{g.Role} - {g.Object} - {g.Action}").ToList();
            return Ok(result);
        }

        [HttpPost]
        [Route("/admin/add-role")]
        public async Task<IActionResult> AddRole([FromQuery] string username, [FromQuery] string role)
        {
            var obj = "/add-role";
            var act = "POST";
            
            if (!await _authService.EnforceAsync(username, obj, act))
            {
                return StatusCode(403, "Access denied, only admins can add new roles.");
            }

            if (_authService.GetAllRoles().Contains(role))
            {
                return StatusCode(409, "That role already exists.");
            }
            
            await _authService.CreateRoleAsync(role);
            return StatusCode(200, $"Created role->{role}");
        }

        [HttpPost]
        [Route("/admin/add-user")]
        public async Task<IActionResult> AddUser([FromQuery] string username,[FromQuery] string newUser, [FromQuery] string role)
        {
            var obj = "/add-user";
            var act = "POST";
            if (!await _authService.EnforceAsync(username, obj, act))
            {
                return StatusCode(403, "Access denied, only admins can add new users.");
            }
            if (!_authService.GetAllRoles().Contains(role))
            {
                return StatusCode(404, "That role doesn't exists.");
            }
            if (_authService.GetAllRoles().Contains(newUser))
            {
                return StatusCode(404, "You can't give a user the same name as a role.");
            }
            if (await _authService.IsUserAsync(newUser))
            {
                return StatusCode(403, "User already exists, you can only change his role");
            }
            await _authService.AssignRoleAsync(newUser, role);
            return StatusCode(200, $"Assigned role->{role} to user {newUser}");
        }

        [HttpPut]
        [Route("/admin/change-role")]
        public async Task<IActionResult> UpdateUser([FromQuery] string username, [FromQuery] string user, [FromQuery] string newRole)
        {
            var obj = "/change-role";
            var act = "PUT";
            if (!await _authService.EnforceAsync(username, obj, act))
            {
                return StatusCode(403, "Access denied, only admins can add new users.");
            }
            if (!_authService.GetAllRoles().Contains(newRole))
            {
                return StatusCode(404, "That role doesn't exists.");
            }
            if (!await _authService.IsUserAsync(user))
            {
                return StatusCode(404, "User doesn't exist.");
            }
            await _authService.UpdateUserRoleAsync(user, newRole);
            return StatusCode(200, $"Updated role for {user} -> role : {newRole}");
        }

        [HttpPost]
        [Route("/admin/add-policy")]
        public async Task<IActionResult> AddPermission([FromQuery] string username,[FromQuery] string role, [FromQuery] string newObject, [FromQuery] string newAction)
        {
            var obj = "/add-policy";
            var act= "POST";

            if (!await _authService.EnforceAsync(username, obj, act))
            {
                return StatusCode(403, "Access denied, only admin can add new policy.");
            }
            if (!_authService.GetAllRoles().Contains(role))
            {
                return StatusCode(404, "That role doesn't exists.");
            }

            await _authService.AddPermissionAsync(role, newObject, newAction);
            return StatusCode(200, $"Granted {role}->{newObject} [{newAction}]");
        }

        [HttpDelete]
        [Route("/admin/delete-user")]
        public async Task<IActionResult> DeleteUser([FromQuery] string username,[FromQuery] string name)
        {
            var obj = "/delete-user";
            var act = "DELETE";

            if (!await _authService.EnforceAsync(username, obj, act))
            {
                return StatusCode(403, "Access denied, only admin can remove user.");
            }
            if (!await _authService.IsUserAsync(name))
            {
                return StatusCode(404, "User doesn't exist.");
            }

            await _authService.DeleteUserAsync(name);
            return StatusCode(200, $"Deleted: User -> {name}");
        }
        
        [HttpDelete]
        [Route("/admin/delete-policy")]
        public async Task<IActionResult> DeletePolicy([FromQuery] string username, [FromQuery] string roleOld, [FromQuery] string objOld, [FromQuery] string actOld)
        {
            var obj = "/delete-policy";
            var act = "DELETE";

            if (!await _authService.EnforceAsync(username, obj, act))
            {
                return StatusCode(403, "Access denied, only admin can remove policy.");
            }
            
            if(!await _authService.IsPolicyAsync(roleOld, objOld, actOld))
            {
                return StatusCode(404, "Policy doesn't exist.");
            }
            
            await _authService.DeletePolicyAsync(roleOld, objOld, actOld);
            return StatusCode(200, $"Deleted: {roleOld}->{objOld}->{actOld}");
        }

        [HttpGet]
        [Route("/admin/all-roles")]
        public async Task<IActionResult> AllRoles([FromQuery] string username)
        {
            var obj = "/all-roles";
            var act = "GET";

            if (!await _authService.EnforceAsync(username, obj, act))
            {
                return StatusCode(403, "Access denied, only admin can see all roles.");
            }

            string retval = string.Empty;

            List<string> roles = _authService.GetAllRoles();

            retval = "All roles: " + string.Join(", ", roles);

            return StatusCode(200, retval);
        }

        [HttpDelete]
        [Route("/admin/delete-role")]
        public async Task<IActionResult> DeleteRole([FromQuery] string username, [FromQuery] string role)
        {
            var obj = "/delete-role";
            var act = "DELETE";
            if (role == "admin")
            {
                return StatusCode(403, "You can't delete admin role.");
            }
            if (role == "none")
            {
                return StatusCode(403, "You can't delete default role (none).");
            }
            if (!await _authService.EnforceAsync(username, obj, act))
            {
                return StatusCode(403, "Access denied, only admin can remove user.");
            }
            if (!_authService.GetAllRoles().Contains(role))
            {
                return StatusCode(404, "That role doesn't exists.");
            }
            await _authService.DeleteRoleAsync(role);
            return StatusCode(200, $"Deleted: role ->{role}");
        }
    }
}

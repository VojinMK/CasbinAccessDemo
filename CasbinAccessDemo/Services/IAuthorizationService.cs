using CasbinAccessDemo.Models.DTO;

namespace CasbinAccessDemo.Services
{
    public interface IAuthorizationService
    {
        Task<bool> EnforceAsync(string subject, string obj, string act);
        
        Task<bool> EnforceAsyncAbac(UserDto subject, string obj, string act);

        Task CreateRoleAsync(string role);

        Task AssignRoleAsync(string username, string role);
        
        Task AddPermissionAsync(string role, string obj, string act);

        Task ClearAllPoliciesAsync();
        
        Task DeleteUserAsync(string username);
        
        Task DeletePolicyAsync(string role,string obj, string act);

        Task<bool> IsPolicyAsync(string role, string obj, string act);
         
        Task<bool> IsUserAsync (string username);
       
        List<string> GetAllRoles();

        Task DeleteRoleAsync(string role);
        
        Task UpdateUserRoleAsync(string username, string newRole);

        Task<string> GetUserRoleAsync(string username);

        Task<List<string>> GetCasbinRuleAsync();

    }
}

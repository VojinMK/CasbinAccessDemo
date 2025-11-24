using CasbinAccessDemo.Models.DTO;

namespace CasbinAccessDemo.Services.DataAccess.Strategies
{
    public interface IResultProvider
    {

        #region User

        Task<List<UserDto>> GetUsersAsync();

        Task<string> DeleteUserAsync(string username);

        Task<bool> IsUserAsync(string username);

        #endregion

        #region Role

        Task DeleteRoleAsync(string role);

        Task<string> UpdateUserRoleAsync(string username, string newRole);

        Task<string> GetUserRoleAsync(string username);

        #endregion

        #region Policy

        Task<List<PolicyDto>> GetPoliciesAsync();

        Task ClearAllPoliciesAsync();

        Task DeletePolicyAsync(string role, string obj, string action);

        Task<bool> IsPolicyAsync(string role, string obj, string action);

        #endregion

        Task<List<string>> GetCasbinRuleAsync();

    }
}
